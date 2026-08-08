package com.routerhealth.controller;

import com.routerhealth.model.Router;
import com.routerhealth.service.RouterService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class FilterControllerTests {

    private FilterController controller;

    @BeforeEach
    void setUp() {
        RouterService routerService = new RouterService();
        routerService.init();
        controller = new FilterController(routerService);
    }

    @Test
    void testGetFilteredRoutersAll() {
        ResponseEntity<Map<String, Object>> response = controller.getFilteredRouters(null, null);
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());

        @SuppressWarnings("unchecked")
        List<Router> routers = (List<Router>) response.getBody().get("routers");
        assertEquals(60, routers.size());
    }

    @Test
    void testGetFilteredRoutersByBuilding() {
        ResponseEntity<Map<String, Object>> response = controller.getFilteredRouters("Hostel-A", null);
        assertEquals(HttpStatus.OK, response.getStatusCode());

        @SuppressWarnings("unchecked")
        List<Router> routers = (List<Router>) response.getBody().get("routers");
        assertFalse(routers.isEmpty());
        assertTrue(routers.stream().allMatch(r -> "Hostel-A".equalsIgnoreCase(r.getBuilding())));
    }
}
