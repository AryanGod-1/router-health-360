package com.routerhealth.service;

import com.routerhealth.model.Complaint;
import com.routerhealth.model.Metric;
import com.routerhealth.model.Router;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

class CsvDataLoadingTests {

    private RouterService routerService;
    private MetricsService metricsService;
    private ComplaintService complaintService;

    @BeforeEach
    void setUp() {
        routerService = new RouterService();
        routerService.init();

        metricsService = new MetricsService();
        metricsService.init();

        complaintService = new ComplaintService();
        complaintService.init();
    }

    @Test
    void testRouterServiceLoadsRouters() {
        List<Router> routers = routerService.getAllRouters();
        assertFalse(routers.isEmpty(), "Routers list should not be empty");
        assertEquals(60, routers.size(), "Should load exactly 60 routers");

        Optional<Router> routerOpt = routerService.getRouterById("R-1000");
        assertTrue(routerOpt.isPresent(), "R-1000 should be present");
        Router r = routerOpt.get();
        assertEquals("TL-841N", r.getModel());
        assertEquals("Lab-Complex", r.getBuilding());
    }

    @Test
    void testMetricsServiceLoadsMetrics() {
        List<Metric> metrics = metricsService.getMetricsForRouter("R-1000");
        assertFalse(metrics.isEmpty(), "Metrics list for R-1000 should not be empty");
        assertEquals(24, metrics.size(), "R-1000 should have 24 metric rows");
    }

    @Test
    void testComplaintServiceLoadsComplaints() {
        List<Complaint> complaints = complaintService.getComplaintsForRouter("R-1002");
        assertFalse(complaints.isEmpty(), "R-1002 should have complaints");
        assertTrue(complaints.size() >= 2, "R-1002 should have at least 2 complaints");

        List<Complaint> emptyComplaints = complaintService.getComplaintsForRouter("R-1000");
        assertNotNull(emptyComplaints, "Should return empty list, not null");
    }
}
