package com.routerhealth.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Router {
    private String routerId;
    private String model;
    private String firmwareVersion;
    private String building;
    private String room;
    private String userType;
    private String issueDate;
}
