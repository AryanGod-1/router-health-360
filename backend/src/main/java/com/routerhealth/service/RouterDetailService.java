package com.routerhealth.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.routerhealth.model.Complaint;
import com.routerhealth.model.Metric;
import com.routerhealth.model.Router;
import com.routerhealth.model.RouterDetailResponse;

@Service
public class RouterDetailService {

    private final RouterService routerService;
    private final MetricsService metricsService;
    private final ComplaintService complaintService;

    public RouterDetailService(RouterService routerService, MetricsService metricsService, ComplaintService complaintService) {
        this.routerService = routerService;
        this.metricsService = metricsService;
        this.complaintService = complaintService;
    }

    public Optional<RouterDetailResponse> getRouterDetails(String routerId) {
        if (routerId == null || routerId.trim().isEmpty()) {
            return Optional.empty();
        }

        Optional<Router> routerOpt = routerService.getRouterById(routerId.trim());
        if (routerOpt.isEmpty()) {
            return Optional.empty();
        }

        Router router = routerOpt.get();
        List<Metric> metrics = metricsService.getMetricsForRouter(router.getRouterId());
        List<Complaint> complaints = complaintService.getComplaintsForRouter(router.getRouterId());

        return Optional.of(new RouterDetailResponse(router, metrics, complaints));
    }
}
