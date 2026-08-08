package com.routerhealth.controller;

import com.routerhealth.model.Router;
import com.routerhealth.service.RouterService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@CrossOrigin(origins = "*")
public class FilterController {

    private final RouterService routerService;

    public FilterController(RouterService routerService) {
        this.routerService = routerService;
    }

    @GetMapping({"/filters", "/api/filters"})
    public ResponseEntity<Map<String, Object>> getFilteredRouters(
            @RequestParam(name = "building", required = false) String building,
            @RequestParam(name = "firmware", required = false) String firmware) {

        List<Router> allRouters = routerService.getAllRouters();

        Set<String> availableBuildings = allRouters.stream()
                .map(Router::getBuilding)
                .filter(Objects::nonNull)
                .collect(Collectors.toCollection(TreeSet::new));

        Set<String> availableFirmwares = allRouters.stream()
                .map(Router::getFirmwareVersion)
                .filter(Objects::nonNull)
                .collect(Collectors.toCollection(TreeSet::new));

        List<Router> filtered = allRouters.stream()
                .filter(r -> (building == null || building.trim().isEmpty() || r.getBuilding().equalsIgnoreCase(building.trim())))
                .filter(r -> (firmware == null || firmware.trim().isEmpty() || r.getFirmwareVersion().equalsIgnoreCase(firmware.trim())))
                .collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("routers", filtered);
        response.put("totalCount", filtered.size());
        response.put("availableBuildings", availableBuildings);
        response.put("availableFirmwares", availableFirmwares);

        return ResponseEntity.ok(response);
    }
}
