package com.routerhealth.backend.service;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Slf4j
@Service
public class CSVDataLoader {

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RouterRecord {
        private String routerId;
        private String model;
        private String firmwareVersion;
        private String building;
        private String room;
        private String userType;
        private String issueDate;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MetricRecord {
        private String routerId;
        private String timestamp;
        private double avgSpeedMbps;
        private double latencyMs;
        private double packetLossPct;
        private int disconnects;
        private int connectedDevices;
        private double signalDbm;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ComplaintRecord {
        private String ticketId;
        private String routerId;
        private String date;
        private String complaintText;
    }

    private final Map<String, RouterRecord> routersMap = new ConcurrentHashMap<>();
    private final Map<String, List<MetricRecord>> metricsMap = new ConcurrentHashMap<>();
    private final Map<String, List<ComplaintRecord>> complaintsMap = new ConcurrentHashMap<>();

    @PostConstruct
    public void init() {
        loadRouters();
        loadMetrics();
        loadComplaints();
        log.info("CSV Dataset successfully loaded: {} routers, {} metric series, {} complaints.",
                routersMap.size(), metricsMap.size(), getTotalComplaintsCount());
    }

    private void loadRouters() {
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(
                new ClassPathResource("data/routers.csv").getInputStream(), StandardCharsets.UTF_8))) {
            String line;
            boolean isHeader = true;
            while ((line = reader.readLine()) != null) {
                if (isHeader) { isHeader = false; continue; }
                String[] parts = line.split(",", -1);
                if (parts.length >= 7) {
                    RouterRecord record = RouterRecord.builder()
                            .routerId(parts[0].trim())
                            .model(parts[1].trim())
                            .firmwareVersion(parts[2].trim())
                            .building(parts[3].trim())
                            .room(parts[4].trim())
                            .userType(parts[5].trim())
                            .issueDate(parts[6].trim())
                            .build();
                    routersMap.put(record.getRouterId(), record);
                }
            }
        } catch (Exception e) {
            log.error("Failed to load routers.csv", e);
        }
    }

    private void loadMetrics() {
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(
                new ClassPathResource("data/metrics.csv").getInputStream(), StandardCharsets.UTF_8))) {
            String line;
            boolean isHeader = true;
            while ((line = reader.readLine()) != null) {
                if (isHeader) { isHeader = false; continue; }
                String[] parts = line.split(",", -1);
                if (parts.length >= 8) {
                    String routerId = parts[0].trim();
                    MetricRecord record = MetricRecord.builder()
                            .routerId(routerId)
                            .timestamp(parts[1].trim())
                            .avgSpeedMbps(parseQuietDouble(parts[2], 50.0))
                            .latencyMs(parseQuietDouble(parts[3], 20.0))
                            .packetLossPct(parseQuietDouble(parts[4], 0.0))
                            .disconnects(parseQuietInt(parts[5], 0))
                            .connectedDevices(parseQuietInt(parts[6], 10))
                            .signalDbm(parseQuietDouble(parts[7], -60.0))
                            .build();
                    metricsMap.computeIfAbsent(routerId, k -> new ArrayList<>()).add(record);
                }
            }
        } catch (Exception e) {
            log.error("Failed to load metrics.csv", e);
        }
    }

    private void loadComplaints() {
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(
                new ClassPathResource("data/COMPLA_1.CSV").getInputStream(), StandardCharsets.UTF_8))) {
            String line;
            boolean isHeader = true;
            while ((line = reader.readLine()) != null) {
                if (isHeader) { isHeader = false; continue; }
                String[] parts = line.split(",", -1);
                if (parts.length >= 4) {
                    String routerId = parts[1].trim();
                    ComplaintRecord record = ComplaintRecord.builder()
                            .ticketId(parts[0].trim())
                            .routerId(routerId)
                            .date(parts[2].trim())
                            .complaintText(parts[3].trim())
                            .build();
                    complaintsMap.computeIfAbsent(routerId, k -> new ArrayList<>()).add(record);
                }
            }
        } catch (Exception e) {
            log.error("Failed to load COMPLA_1.CSV", e);
        }
    }

    public Map<String, RouterRecord> getRoutersMap() {
        return Collections.unmodifiableMap(routersMap);
    }

    public Map<String, List<MetricRecord>> getMetricsMap() {
        return Collections.unmodifiableMap(metricsMap);
    }

    public Map<String, List<ComplaintRecord>> getComplaintsMap() {
        return Collections.unmodifiableMap(complaintsMap);
    }

    private int getTotalComplaintsCount() {
        return complaintsMap.values().stream().mapToInt(List::size).sum();
    }

    private double parseQuietDouble(String str, double defaultVal) {
        try {
            return Double.parseDouble(str.trim());
        } catch (Exception e) {
            return defaultVal;
        }
    }

    private int parseQuietInt(String str, int defaultVal) {
        try {
            return Integer.parseInt(str.trim());
        } catch (Exception e) {
            return defaultVal;
        }
    }
}
