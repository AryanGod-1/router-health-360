package com.routerhealth.backend.service;

import com.routerhealth.backend.dto.KeyStatsDTO;
import com.routerhealth.backend.dto.RouterRankingDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class RankingService {

    private final CSVDataLoader csvDataLoader;

    /**
     * HEALTH SCORE COMPUTATION FORMULA (0 to 100):
     * 1) Speed Score (25%): min(100, (avgSpeed / 100) * 100)
     * 2) Latency Score (25%): max(0, 100 - (avgLatency / 300) * 100)
     * 3) Packet Loss Score (25%): max(0, 100 - (avgPacketLoss / 20) * 100)
     * 4) Disconnects Score (15%): max(0, 100 - (totalDisconnects / 20) * 100)
     * 5) Signal Score (10%): max(0, min(100, 100 + (avgSignal + 90) * 2.0))
     *
     * Weighted Total = 0.25*Speed + 0.25*Latency + 0.25*PacketLoss + 0.15*Disconnects + 0.10*Signal
     * Sorted ASCENDING by health score (worst health score first).
     */
    public List<RouterRankingDTO> getRankings() {
        Map<String, CSVDataLoader.RouterRecord> routersMap = csvDataLoader.getRoutersMap();
        Map<String, List<CSVDataLoader.MetricRecord>> metricsMap = csvDataLoader.getMetricsMap();

        List<RouterRankingDTO> rankings = new ArrayList<>();

        for (Map.Entry<String, CSVDataLoader.RouterRecord> entry : routersMap.entrySet()) {
            String routerId = entry.getKey();
            CSVDataLoader.RouterRecord router = entry.getValue();
            List<CSVDataLoader.MetricRecord> metrics = metricsMap.getOrDefault(routerId, List.of());

            KeyStatsDTO keyStats = computeKeyStats(metrics);
            double healthScore = computeHealthScore(keyStats);
            String status = determineStatus(healthScore);
            String topIssue = determineTopIssue(keyStats);

            RouterRankingDTO dto = RouterRankingDTO.builder()
                    .routerId(routerId)
                    .healthScore(healthScore)
                    .status(status)
                    .building(router.getBuilding())
                    .room(router.getRoom())
                    .model(router.getModel())
                    .firmwareVersion(router.getFirmwareVersion())
                    .topIssue(topIssue)
                    .keyStats(keyStats)
                    .build();

            rankings.add(dto);
        }

        // Sort worst-first (ascending health score)
        rankings.sort(Comparator.comparingDouble(RouterRankingDTO::getHealthScore));
        return rankings;
    }

    public KeyStatsDTO computeKeyStats(List<CSVDataLoader.MetricRecord> metrics) {
        if (metrics.isEmpty()) {
            return KeyStatsDTO.builder()
                    .avgSpeedMbps(0.0)
                    .avgLatencyMs(0.0)
                    .avgPacketLossPct(0.0)
                    .totalDisconnects(0)
                    .avgConnectedDevices(0)
                    .avgSignalDbm(-90.0)
                    .build();
        }

        double totalSpeed = 0.0;
        double totalLatency = 0.0;
        double totalLoss = 0.0;
        int totalDisconnects = 0;
        int totalDevices = 0;
        double totalSignal = 0.0;
        int count = metrics.size();

        for (CSVDataLoader.MetricRecord m : metrics) {
            totalSpeed += m.getAvgSpeedMbps();
            totalLatency += m.getLatencyMs();
            totalLoss += m.getPacketLossPct();
            totalDisconnects += m.getDisconnects();
            totalDevices += m.getConnectedDevices();
            totalSignal += m.getSignalDbm();
        }

        return KeyStatsDTO.builder()
                .avgSpeedMbps(round(totalSpeed / count))
                .avgLatencyMs(round(totalLatency / count))
                .avgPacketLossPct(round(totalLoss / count))
                .totalDisconnects(totalDisconnects)
                .avgConnectedDevices((int) Math.round((double) totalDevices / count))
                .avgSignalDbm(round(totalSignal / count))
                .build();
    }

    public double computeHealthScore(KeyStatsDTO stats) {
        double speedScore = Math.min(100.0, (stats.getAvgSpeedMbps() / 100.0) * 100.0);
        double latencyScore = Math.max(0.0, 100.0 - (stats.getAvgLatencyMs() / 300.0) * 100.0);
        double packetLossScore = Math.max(0.0, 100.0 - (stats.getAvgPacketLossPct() / 20.0) * 100.0);
        double disconnectsScore = Math.max(0.0, 100.0 - (stats.getTotalDisconnects() / 20.0) * 100.0);
        
        double rawSignal = stats.getAvgSignalDbm();
        double signalScore = Math.max(0.0, Math.min(100.0, 100.0 + (rawSignal + 90.0) * 2.0));

        double weightedTotal = (0.25 * speedScore) +
                               (0.25 * latencyScore) +
                               (0.25 * packetLossScore) +
                               (0.15 * disconnectsScore) +
                               (0.10 * signalScore);

        return round(Math.max(0.0, Math.min(100.0, weightedTotal)));
    }

    private String determineStatus(double healthScore) {
        if (healthScore < 45.0) {
            return "CRITICAL";
        } else if (healthScore < 70.0) {
            return "DEGRADED";
        } else {
            return "HEALTHY";
        }
    }

    private String determineTopIssue(KeyStatsDTO stats) {
        if (stats.getAvgPacketLossPct() >= 5.0) {
            return "High Packet Loss (" + stats.getAvgPacketLossPct() + "%)";
        } else if (stats.getAvgLatencyMs() >= 150.0) {
            return "High Latency (" + stats.getAvgLatencyMs() + " ms)";
        } else if (stats.getTotalDisconnects() >= 5) {
            return "Frequent Disconnects (" + stats.getTotalDisconnects() + ")";
        } else if (stats.getAvgSpeedMbps() < 20.0) {
            return "Low Throughput (" + stats.getAvgSpeedMbps() + " Mbps)";
        } else {
            return "None (Optimal)";
        }
    }

    private double round(double val) {
        return BigDecimal.valueOf(val).setScale(1, RoundingMode.HALF_UP).doubleValue();
    }
}
