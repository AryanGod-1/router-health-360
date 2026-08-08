package com.routerhealth.backend;

import com.routerhealth.backend.dto.RouterRankingDTO;
import com.routerhealth.backend.service.RankingService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
public class RankingControllerTest {

    @Autowired
    private RankingService rankingService;

    @Test
    void testGetRankingsSortedWorstFirst() {
        List<RouterRankingDTO> rankings = rankingService.getRankings();

        assertThat(rankings).isNotEmpty();
        assertThat(rankings.size()).isEqualTo(60);

        // Verify sorted ascending (worst health score first)
        for (int i = 0; i < rankings.size() - 1; i++) {
            assertThat(rankings.get(i).getHealthScore())
                    .isLessThanOrEqualTo(rankings.get(i + 1).getHealthScore());
        }

        // Verify worst router is one of sustained bad routers (e.g. R-1042, R-1015, R-1028)
        List<String> worst10Ids = rankings.subList(0, 10).stream()
                .map(RouterRankingDTO::getRouterId)
                .toList();

        assertThat(worst10Ids).contains("R-1042");
        System.out.println("Top 3 worst routers: ");
        rankings.subList(0, 3).forEach(r ->
                System.out.println(r.getRouterId() + " -> Score: " + r.getHealthScore() + " (" + r.getTopIssue() + ")")
        );
    }
}
