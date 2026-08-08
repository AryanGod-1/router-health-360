package com.routerhealth.backend.service;

import com.routerhealth.backend.dto.CopilotRequestDTO;
import com.routerhealth.backend.dto.CopilotResponseDTO;
import com.routerhealth.backend.dto.KeyStatsDTO;
import com.routerhealth.backend.exception.RouterNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CopilotService {

    private final CSVDataLoader csvDataLoader;
    private final RankingService rankingService;

    public CopilotResponseDTO diagnose(CopilotRequestDTO request) {
        String routerId = request.getRouterId();
        if (routerId == null || routerId.trim().isEmpty()) {
            throw new IllegalArgumentException("Router ID must not be empty.");
        }

        routerId = routerId.trim();
        Map<String, CSVDataLoader.RouterRecord> routersMap = csvDataLoader.getRoutersMap();
        if (!routersMap.containsKey(routerId)) {
            throw new RouterNotFoundException("Router with ID '" + routerId + "' was not found in the campus dataset.");
        }

        CSVDataLoader.RouterRecord router = routersMap.get(routerId);
        List<CSVDataLoader.MetricRecord> metrics = csvDataLoader.getMetricsMap().getOrDefault(routerId, List.of());
        List<CSVDataLoader.ComplaintRecord> complaints = csvDataLoader.getComplaintsMap().getOrDefault(routerId, List.of());

        KeyStatsDTO keyStats = rankingService.computeKeyStats(metrics);
        double healthScore = rankingService.computeHealthScore(keyStats);

        String cause;
        String evidence;
        String fix;
        String status;

        if (healthScore < 70.0) {
            // Sustained bad / degraded metrics
            status = healthScore < 45.0 ? "CRITICAL" : "DEGRADED";
            if (keyStats.getAvgPacketLossPct() >= 5.0) {
                cause = "Sustained high packet loss and packet dropouts across 24 hours.";
                evidence = String.format("Average packet loss is %.1f%% with average latency of %.1f ms and %d disconnects recorded over 24 hours (%s, %s).",
                        keyStats.getAvgPacketLossPct(), keyStats.getAvgLatencyMs(), keyStats.getTotalDisconnects(), router.getBuilding(), router.getRoom());
                fix = "Update router firmware to the latest version or relocate router to reduce RF signal interference.";
            } else if (keyStats.getAvgLatencyMs() >= 150.0) {
                cause = "Severe network latency and bufferbloat under active load.";
                evidence = String.format("Average latency is %.1f ms (threshold: 100 ms) with throughput averaging %.1f Mbps across %d connected devices.",
                        keyStats.getAvgLatencyMs(), keyStats.getAvgSpeedMbps(), keyStats.getAvgConnectedDevices());
                fix = "Upgrade campus uplink bandwidth or adjust Quality of Service (QoS) queueing parameters.";
            } else if (keyStats.getTotalDisconnects() >= 5) {
                cause = "Frequent intermittent wireless access point dropouts.";
                evidence = String.format("Total %d disconnect events observed in 24 hours, average signal strength %.1f dBm.",
                        keyStats.getTotalDisconnects(), keyStats.getAvgSignalDbm());
                fix = "Inspect router power adapter and replace hardware if interface restarts persist.";
            } else {
                cause = "Low wireless throughput performance.";
                evidence = String.format("Average speed is %.1f Mbps, signal strength %.1f dBm.",
                        keyStats.getAvgSpeedMbps(), keyStats.getAvgSignalDbm());
                fix = "Relocate router to a higher central location in " + router.getRoom() + ".";
            }
        } else {
            // Metrics are healthy (healthScore >= 70.0)
            if (!complaints.isEmpty()) {
                // Healthy metrics but user complaints exist
                status = "HEALTHY_WITH_COMPLAINTS";
                CSVDataLoader.ComplaintRecord sampleComplaint = complaints.get(0);
                cause = "Client-side environmental or configuration issue (Router metrics are telemetry-healthy).";
                evidence = String.format("Router metrics show healthy status (Avg Speed: %.1f Mbps, Latency: %.1f ms, Packet Loss: %.1f%%). However, %d user complaint ticket(s) filed: \"%s\".",
                        keyStats.getAvgSpeedMbps(), keyStats.getAvgLatencyMs(), keyStats.getAvgPacketLossPct(),
                        complaints.size(), sampleComplaint.getComplaintText());
                fix = "User education: check user client device Wi-Fi adapter settings and 5GHz band selection rather than replacing hardware.";
            } else {
                // Completely healthy
                status = "HEALTHY";
                cause = "Optimal operational performance.";
                evidence = String.format("Router %s in %s (%s) operates with %.1f Mbps average speed, %.1f ms latency, %.1f%% packet loss, and 0 critical dropouts.",
                        routerId, router.getBuilding(), router.getRoom(), keyStats.getAvgSpeedMbps(), keyStats.getAvgLatencyMs(), keyStats.getAvgPacketLossPct());
                fix = "No repair required. Maintain standard monitoring schedule.";
            }
        }

        return CopilotResponseDTO.builder()
                .routerId(routerId)
                .cause(cause)
                .evidence(evidence)
                .fix(fix)
                .status(status)
                .healthScore(healthScore)
                .build();
    }
}
