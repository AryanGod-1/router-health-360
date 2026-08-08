package com.routerhealth.model;

import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RouterDetailResponse {
    private String routerId;
    private String model;
    private String firmwareVersion;
    private String building;
    private String room;
    private String userType;
    private String issueDate;
    private List<Metric> metrics = new ArrayList<>();
    private List<Complaint> complaints = new ArrayList<>();

    public RouterDetailResponse(Router router, List<Metric> metrics, List<Complaint> complaints) {
        if (router != null) {
            this.routerId = router.getRouterId();
            this.model = router.getModel();
            this.firmwareVersion = router.getFirmwareVersion();
            this.building = router.getBuilding();
            this.room = router.getRoom();
            this.userType = router.getUserType();
            this.issueDate = router.getIssueDate();
        }
        this.metrics = (metrics != null) ? metrics : new ArrayList<>();
        this.complaints = (complaints != null) ? complaints : new ArrayList<>();
    }
}
