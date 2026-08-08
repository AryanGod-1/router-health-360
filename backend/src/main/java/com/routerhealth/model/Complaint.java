package com.routerhealth.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Complaint {
    private String ticketId;
    private String routerId;
    private String date;
    private String complaintText;
}
