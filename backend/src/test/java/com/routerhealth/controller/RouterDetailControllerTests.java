package com.routerhealth.controller;

import com.routerhealth.model.RouterDetailResponse;
import com.routerhealth.service.ComplaintService;
import com.routerhealth.service.MetricsService;
import com.routerhealth.service.RouterDetailService;
import com.routerhealth.service.RouterService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class RouterDetailControllerTests {

    private RouterDetailController controller;

    @BeforeEach
    void setUp() {
        RouterService routerService = new RouterService();
        routerService.init();

        MetricsService metricsService = new MetricsService();
        metricsService.init();

        ComplaintService complaintService = new ComplaintService();
        complaintService.init();

        RouterDetailService routerDetailService = new RouterDetailService(routerService, metricsService, complaintService);
        controller = new RouterDetailController(routerDetailService);
    }

    @Test
    void testGetRouterDetailSuccess() {
        ResponseEntity<?> response = controller.getRouterById("R-1002");
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertTrue(response.getBody() instanceof RouterDetailResponse);

        RouterDetailResponse detail = (RouterDetailResponse) response.getBody();
        assertEquals("R-1002", detail.getRouterId());
        assertEquals("TL-841N", detail.getModel());
        assertEquals(24, detail.getMetrics().size());
        assertFalse(detail.getComplaints().isEmpty());
    }

    @Test
    void testGetRouterDetailNoComplaints() {
        ResponseEntity<?> response = controller.getRouterById("R-1001");
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertTrue(response.getBody() instanceof RouterDetailResponse);

        RouterDetailResponse detail = (RouterDetailResponse) response.getBody();
        assertEquals("R-1001", detail.getRouterId());
        assertEquals(24, detail.getMetrics().size());
        assertNotNull(detail.getComplaints(), "Complaints should not be null");
        assertTrue(detail.getComplaints().isEmpty(), "R-1001 should have empty complaints list");
    }

    @Test
    void testGetRouterDetailNotFound() {
        ResponseEntity<?> response = controller.getRouterById("R-9999");
        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
        assertTrue(response.getBody() instanceof Map);

        @SuppressWarnings("unchecked")
        Map<String, Object> body = (Map<String, Object>) response.getBody();
        assertEquals("Router not found", body.get("error"));
        assertEquals("R-9999", body.get("routerId"));
    }
}
