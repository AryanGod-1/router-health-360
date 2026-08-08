package com.routerhealth.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class KeyStatsDTO {
    private double avgSpeedMbps;
    private double avgLatencyMs;
    private double avgPacketLossPct;
    private int totalDisconnects;
    private int avgConnectedDevices;
    private double avgSignalDbm;
}
