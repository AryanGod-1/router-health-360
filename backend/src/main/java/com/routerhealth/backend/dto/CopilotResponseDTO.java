package com.routerhealth.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CopilotResponseDTO {
    private String routerId;
    private String cause;
    private String evidence;
    private String fix;
    private String status;
    private double healthScore;
}
