package com.routerhealth.controller;

import com.routerhealth.model.Metric;
import com.routerhealth.model.Router;
import com.routerhealth.service.ComplaintService;
import com.routerhealth.service.MetricsService;
import com.routerhealth.service.RouterService;
import jakarta.annotation.PostConstruct;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@CrossOrigin(origins = "*")
public class RankingsController {

    private final RouterService routerService;
    private final MetricsService metricsService;
    private final ComplaintService complaintService;
    private final Map<String, Double> precomputedScoresMap = new ConcurrentHashMap<>();

    public RankingsController(RouterService routerService, MetricsService metricsService, ComplaintService complaintService) {
        this.routerService = routerService;
        this.metricsService = metricsService;
        this.complaintService = complaintService;
    }

    @PostConstruct
    public void init() {
        loadPrecomputedScores();
    }

    private void loadPrecomputedScores() {
        try {
            Resource resource = new ClassPathResource("data/scores.json");
            if (resource.exists()) {
                try (BufferedReader reader = new BufferedReader(new InputStreamReader(resource.getInputStream(), StandardCharsets.UTF_8))) {
                    String line;
                    String currentRouterId = null;
                    while ((line = reader.readLine()) != null) {
                        line = line.trim();
                        if (line.contains("\"router_id\":")) {
                            int start = line.indexOf(":") + 1;
                            String val = line.substring(start).replace("\"", "").replace(",", "").trim();
                            currentRouterId = val;
                        } else if (line.contains("\"health_score\":") && currentRouterId != null) {
                            int start = line.indexOf(":") + 1;
                            String val = line.substring(start).replace(",", "").trim();
                            try {
                                double score = Double.parseDouble(val);
                                precomputedScoresMap.put(currentRouterId, score);
                            } catch (NumberFormatException ignored) {}
                            currentRouterId = null;
                        }
                    }
                }
                System.out.println("Loaded " + precomputedScoresMap.size() + " precomputed router scores from scores.json");
            }
        } catch (Exception e) {
            System.err.println("Note: scores.json load error: " + e.getMessage());
        }
    }

    @GetMapping({"/rankings", "/api/rankings"})
    public ResponseEntity<List<Map<String, Object>>> getRankings() {
        List<Router> routers = routerService.getAllRouters();
        List<Map<String, Object>> rankingList = new ArrayList<>();

        for (Router r : routers) {
            List<Metric> metrics = metricsService.getMetricsForRouter(r.getRouterId());
            double healthScore;
            if (precomputedScoresMap.containsKey(r.getRouterId())) {
                healthScore = precomputedScoresMap.get(r.getRouterId());
            } else {
                healthScore = calculateHealthScore(metrics);
            }

            String topIssue = determineTopIssue(metrics, complaintService.getComplaintsForRouter(r.getRouterId()).size(), healthScore);

            Map<String, Object> item = new LinkedHashMap<>();
            item.put("routerId", r.getRouterId());
            item.put("model", r.getModel());
            item.put("firmwareVersion", r.getFirmwareVersion());
            item.put("building", r.getBuilding());
            item.put("room", r.getRoom());
            item.put("userType", r.getUserType());
            item.put("issueDate", r.getIssueDate());
            item.put("healthScore", Math.round(healthScore * 100.0) / 100.0);
            item.put("topIssue", topIssue);
            item.put("complaintCount", complaintService.getComplaintsForRouter(r.getRouterId()).size());
            rankingList.add(item);
        }

        // Sort ascending by health score (worst first)
        rankingList.sort(Comparator.comparingDouble(a -> (Double) a.get("healthScore")));

        return ResponseEntity.ok(rankingList);
    }

    private double calculateHealthScore(List<Metric> metrics) {
        if (metrics == null || metrics.isEmpty()) return 50.0;

        double avgSpeed = metrics.stream().mapToDouble(Metric::getAvgSpeedMbps).average().orElse(50.0);
        double avgLatency = metrics.stream().mapToDouble(Metric::getLatencyMs).average().orElse(50.0);
        double avgLoss = metrics.stream().mapToDouble(Metric::getPacketLossPct).average().orElse(1.0);
        double totalDisconnects = metrics.stream().mapToInt(Metric::getDisconnects).sum();
        double avgSignal = metrics.stream().mapToDouble(Metric::getSignalDbm).average().orElse(-65.0);

        double speedScore = Math.min(100.0, (avgSpeed / 80.0) * 100.0);
        double latencyScore = Math.max(0.0, 100.0 - (avgLatency / 120.0 * 100.0));
        double lossScore = Math.max(0.0, 100.0 - (avgLoss * 15.0));
        double disconnectScore = Math.max(0.0, 100.0 - (totalDisconnects * 8.0));
        double signalScore = Math.max(0.0, Math.min(100.0, 100.0 + avgSignal));

        double score = (0.25 * speedScore) + (0.25 * latencyScore) + (0.25 * lossScore) + (0.15 * disconnectScore) + (0.10 * signalScore);
        return Math.max(0.0, Math.min(100.0, score));
    }

    private String determineTopIssue(List<Metric> metrics, int complaintCount, double healthScore) {
        if (healthScore < 20.0) {
            return "Severe Degradation (Score: " + String.format("%.2f", healthScore) + ")";
        }
        if (metrics == null || metrics.isEmpty()) return "No Telemetry Data";

        double avgLoss = metrics.stream().mapToDouble(Metric::getPacketLossPct).average().orElse(0);
        double avgLatency = metrics.stream().mapToDouble(Metric::getLatencyMs).average().orElse(0);
        int totalDisconnects = metrics.stream().mapToInt(Metric::getDisconnects).sum();
        double avgSpeed = metrics.stream().mapToDouble(Metric::getAvgSpeedMbps).average().orElse(100);

        if (avgLoss > 3.0) return "High Packet Loss (" + String.format("%.1f", avgLoss) + "%)";
        if (totalDisconnects >= 4) return "Frequent Disconnects (" + totalDisconnects + " drops)";
        if (avgLatency > 70) return "High Latency (" + String.format("%.0f", avgLatency) + "ms)";
        if (avgSpeed < 25) return "Low Speed (" + String.format("%.1f", avgSpeed) + " Mbps)";
        if (complaintCount > 0) return "User Reported Issues";
        return "Optimal Performance";
    }
}
