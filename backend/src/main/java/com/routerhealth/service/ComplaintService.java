package com.routerhealth.service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import com.routerhealth.model.Complaint;

import jakarta.annotation.PostConstruct;

@Service
public class ComplaintService {

    private final Map<String, List<Complaint>> complaintMap = new ConcurrentHashMap<>();

    @PostConstruct
    public void init() {
        loadComplaintsFromCsv();
    }

    public void loadComplaintsFromCsv() {
        try {
            Resource resource = new ClassPathResource("data/COMPLA_1.CSV");
            if (!resource.exists()) {
                resource = new ClassPathResource("data/COMPLA~1.CSV");
            }
            if (!resource.exists()) {
                System.err.println("WARN: Complaint CSV file not found in classpath data/");
                return;
            }

            int count = 0;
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

                    // CSV lines format: ticket_id,router_id,date,complaint_text (complaint_text can contain spaces)
                    String[] parts = line.split(",", 4);
                    if (parts.length >= 4) {
                        String ticketId = parts[0].trim();
                        String routerId = parts[1].trim();
                        String date = parts[2].trim();
                        String complaintText = parts[3].trim();

                        Complaint complaint = new Complaint(ticketId, routerId, date, complaintText);
                        complaintMap.computeIfAbsent(routerId, k -> new ArrayList<>()).add(complaint);
                        count++;
                    }
                }
            }
            System.out.println("Loaded " + count + " complaints for " + complaintMap.size() + " routers from complaint CSV");
        } catch (Exception e) {
            System.err.println("Error loading complaint CSV: " + e.getMessage());
            e.printStackTrace();
        }
    }

    public List<Complaint> getComplaintsForRouter(String routerId) {
        if (routerId == null) return Collections.emptyList();
        return complaintMap.getOrDefault(routerId.trim(), Collections.emptyList());
    }

    public List<Complaint> getAllComplaints() {
        List<Complaint> all = new ArrayList<>();
        for (List<Complaint> list : complaintMap.values()) {
            all.addAll(list);
        }
        return all;
    }
}