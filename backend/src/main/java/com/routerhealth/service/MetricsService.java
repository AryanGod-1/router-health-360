package com.routerhealth.service;

import com.routerhealth.model.Metric;
import jakarta.annotation.PostConstruct;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class MetricsService {

    private final Map<String, List<Metric>> routerMetricsMap = new ConcurrentHashMap<>();

    @PostConstruct
    public void init() {
        loadMetricsFromCsv();
    }

    public void loadMetricsFromCsv() {
        try {
            Resource resource = new ClassPathResource("data/metrics.csv");
            if (!resource.exists()) {
                System.err.println("WARN: metrics.csv not found in classpath data/");
                return;
            }

            int totalRows = 0;
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(resource.getInputStream(), StandardCharsets.UTF_8))) {
                String line;
                boolean isHeader = true;
                while ((line = reader.readLine()) != null) {
                    line = line.trim();
                    if (line.isEmpty()) continue;
                    if (isHeader) {
                        isHeader = false;
                        continue;
                    }

                    String[] parts = line.split(",", -1);
                    if (parts.length >= 8) {
                        try {
                            String routerId = parts[0].trim();
                            String hour = parts[1].trim();
                            double avgSpeedMbps = Double.parseDouble(parts[2].trim());
                            double latencyMs = Double.parseDouble(parts[3].trim());
                            double packetLossPct = Double.parseDouble(parts[4].trim());
                            int disconnects = Integer.parseInt(parts[5].trim());
                            int connectedDevices = Integer.parseInt(parts[6].trim());
                            double signalDbm = Double.parseDouble(parts[7].trim());

                            Metric metric = new Metric(routerId, hour, avgSpeedMbps, latencyMs, packetLossPct, disconnects, connectedDevices, signalDbm);
                            routerMetricsMap.computeIfAbsent(routerId, k -> new ArrayList<>()).add(metric);
                            totalRows++;
                        } catch (NumberFormatException nfe) {
                            System.err.println("Skip invalid metrics row: " + line);
                        }
                    }
                }
            }
            System.out.println("Loaded " + totalRows + " metric readings across " + routerMetricsMap.size() + " routers from metrics.csv");
        } catch (Exception e) {
            System.err.println("Error loading metrics.csv: " + e.getMessage());
            e.printStackTrace();
        }
    }

    public List<Metric> getMetricsForRouter(String routerId) {
        if (routerId == null) return Collections.emptyList();
        return routerMetricsMap.getOrDefault(routerId.trim(), Collections.emptyList());
    }

    public Map<String, List<Metric>> getAllMetrics() {
        return Collections.unmodifiableMap(routerMetricsMap);
    }
}
