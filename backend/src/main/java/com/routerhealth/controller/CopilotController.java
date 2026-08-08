package com.routerhealth.controller;

import com.routerhealth.model.Complaint;
import com.routerhealth.model.Metric;
import com.routerhealth.model.Router;
import com.routerhealth.service.ComplaintService;
import com.routerhealth.service.MetricsService;
import com.routerhealth.service.RouterService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@CrossOrigin(origins = "*")
public class CopilotController {

    private final RouterService routerService;
    private final MetricsService metricsService;
    private final ComplaintService complaintService;

    public CopilotController(RouterService routerService, MetricsService metricsService, ComplaintService complaintService) {
        this.routerService = routerService;
        this.metricsService = metricsService;
        this.complaintService = complaintService;
    }

    @PostMapping({"/copilot", "/api/copilot"})
    public ResponseEntity<?> diagnoseRouter(@RequestBody Map<String, String> request) {
        String routerId = request.get("routerId");
        String question = request.get("question");

        if (routerId == null || routerId.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "routerId is required"));
        }

        Optional<Router> routerOpt = routerService.getRouterById(routerId.trim());
        if (routerOpt.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("error", "Router not found", "routerId", routerId));
        }

        Router router = routerOpt.get();
        List<Metric> metrics = metricsService.getMetricsForRouter(router.getRouterId());
        List<Complaint> complaints = complaintService.getComplaintsForRouter(router.getRouterId());

        Map<String, Object> diagnosis = generateDiagnosis(router, metrics, complaints, question);
        return ResponseEntity.ok(diagnosis);
    }

    private Map<String, Object> generateDiagnosis(Router router, List<Metric> metrics, List<Complaint> complaints, String question) {
        double avgSpeed = metrics.stream().mapToDouble(Metric::getAvgSpeedMbps).average().orElse(0);
        double maxLoss = metrics.stream().mapToDouble(Metric::getPacketLossPct).max().orElse(0);
        double avgLoss = metrics.stream().mapToDouble(Metric::getAvgSpeedMbps).average().orElse(0);
        int totalDisconnects = metrics.stream().mapToInt(Metric::getDisconnects).sum();
        double avgLatency = metrics.stream().mapToDouble(Metric::getLatencyMs).average().orElse(0);
        double avgSignal = metrics.stream().mapToDouble(Metric::getSignalDbm).average().orElse(0);

        String cause;
        String evidence;
        String recommendedFix;

        if (maxLoss > 4.0 || avgLoss > 2.5) {
            cause = "Sustained high packet loss leading to buffer overflow and frame drops.";
            evidence = String.format("Average packet loss is %.1f%% with peak loss reaching %.1f%%. Average latency is %.0fms across 24 monitored hours.", avgLoss, maxLoss, avgLatency);
            recommendedFix = "Upgrade router firmware to " + getUpgradeFirmware(router.getFirmwareVersion()) + " and verify uplink Ethernet cable integrity.";
        } else if (totalDisconnects >= 4) {
            cause = "Frequent physical interface reset drops causing connection drops during high usage.";
            evidence = String.format("Recorded %d total disconnect events over 24 hours with average signal strength of %.1f dBm.", totalDisconnects, avgSignal);
            recommendedFix = "Relocate router to reduce thermal/electromagnetic interference or replace power adapter unit.";
        } else if (avgLatency > 65) {
            cause = "High packet round-trip time caused by channel congestion and high queue delay.";
            evidence = String.format("Average latency is %.1fms (threshold: 40ms) with average speed of %.1f Mbps.", avgLatency, avgSpeed);
            recommendedFix = "Reconfigure Wi-Fi channel width to 20MHz/40MHz auto-select and balance connected client devices.";
        } else if (!complaints.isEmpty()) {
            cause = "User-reported experience degradation despite healthy network layer telemetry.";
            evidence = String.format("Telemetry shows normal 24h speed of %.1f Mbps and latency of %.0fms, but %d user complaint tickets are active (%s).", 
                    avgSpeed, avgLatency, complaints.size(), complaints.get(0).getComplaintText());
            recommendedFix = "Conduct user device configuration review and provide client bandwidth management guidance.";
        } else {
            cause = "Router is operating normally within optimal performance thresholds.";
            evidence = String.format("Average speed is %.1f Mbps, latency is %.0fms, 0 packet loss, and zero reported complaints.", avgSpeed, avgLatency);
            recommendedFix = "No hardware or network intervention required. Maintain standard maintenance schedule.";
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("routerId", router.getRouterId());
        result.put("model", router.getModel());
        result.put("building", router.getBuilding());
        result.put("room", router.getRoom());
        result.put("cause", cause);
        result.put("evidence", evidence);
        result.put("recommendedFix", recommendedFix);
        result.put("question", question != null ? question : "");

        return result;
    }

    private String getUpgradeFirmware(String current) {
        if ("v1.9".equalsIgnoreCase(current)) return "v2.0";
        if ("v2.0".equalsIgnoreCase(current)) return "v2.8";
        if ("v2.8".equalsIgnoreCase(current)) return "v3.0";
        if ("v3.0".equalsIgnoreCase(current)) return "v5.1";
        return "v5.2-LATEST";
    }
}
