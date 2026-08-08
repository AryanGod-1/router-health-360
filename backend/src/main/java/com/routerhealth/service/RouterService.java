package com.routerhealth.service;

import com.routerhealth.model.Router;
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
public class RouterService {

    private final Map<String, Router> routerMap = new ConcurrentHashMap<>();

    @PostConstruct
    public void init() {
        loadRoutersFromCsv();
    }

    public void loadRoutersFromCsv() {
        try {
            Resource resource = new ClassPathResource("data/routers.csv");
            if (!resource.exists()) {
                System.err.println("WARN: routers.csv not found in classpath data/");
                return;
            }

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
                    if (parts.length >= 7) {
                        String routerId = parts[0].trim();
                        String model = parts[1].trim();
                        String firmwareVersion = parts[2].trim();
                        String building = parts[3].trim();
                        String room = parts[4].trim();
                        String userType = parts[5].trim();
                        String issueDate = parts[6].trim();

                        Router router = new Router(routerId, model, firmwareVersion, building, room, userType, issueDate);
                        routerMap.put(routerId, router);
                    }
                }
            }
            System.out.println("Loaded " + routerMap.size() + " routers from routers.csv");
        } catch (Exception e) {
            System.err.println("Error loading routers.csv: " + e.getMessage());
            e.printStackTrace();
        }
    }

    public List<Router> getAllRouters() {
        return new ArrayList<>(routerMap.values());
    }

    public Optional<Router> getRouterById(String routerId) {
        if (routerId == null) return Optional.empty();
        return Optional.ofNullable(routerMap.get(routerId.trim()));
    }
}
