package com.routerhealth.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Metric {
    private String routerId;
    private String hour;
    private double avgSpeedMbps;
    private double latencyMs;
    private double packetLossPct;
    private int disconnects;
    private int connectedDevices;
    private double signalDbm;
}
