package com.routerhealth.controller;

import com.routerhealth.model.RouterDetailResponse;
import com.routerhealth.service.RouterDetailService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "*")
public class RouterDetailController {

    private final RouterDetailService routerDetailService;

    public RouterDetailController(RouterDetailService routerDetailService) {
        this.routerDetailService = routerDetailService;
    }

    @GetMapping({"/routers/{id}", "/api/routers/{id}"})
    public ResponseEntity<?> getRouterById(@PathVariable("id") String id) {
        Optional<RouterDetailResponse> detailsOpt = routerDetailService.getRouterDetails(id);
        if (detailsOpt.isPresent()) {
            return ResponseEntity.ok(detailsOpt.get());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Router not found", "routerId", id));
        }
    }
}
