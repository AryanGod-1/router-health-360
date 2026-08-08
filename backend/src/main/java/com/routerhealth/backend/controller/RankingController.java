package com.routerhealth.backend.controller;

import com.routerhealth.backend.dto.RouterRankingDTO;
import com.routerhealth.backend.service.RankingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/rankings")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class RankingController {

    private final RankingService rankingService;

    @GetMapping
    public ResponseEntity<List<RouterRankingDTO>> getRankings() {
        List<RouterRankingDTO> rankings = rankingService.getRankings();
        return ResponseEntity.ok(rankings);
    }
}
