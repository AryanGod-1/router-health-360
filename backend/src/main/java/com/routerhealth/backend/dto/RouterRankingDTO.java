package com.routerhealth.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RouterRankingDTO {
    private String routerId;
    private double healthScore;
    private String status; // CRITICAL, DEGRADED, HEALTHY
    private String building;
    private String room;
    private String model;
    private String firmwareVersion;
    private String topIssue;
    private KeyStatsDTO keyStats;
}
