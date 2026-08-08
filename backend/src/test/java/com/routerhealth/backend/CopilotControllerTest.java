package com.routerhealth.backend;

import com.routerhealth.backend.dto.CopilotRequestDTO;
import com.routerhealth.backend.dto.CopilotResponseDTO;
import com.routerhealth.backend.exception.RouterNotFoundException;
import com.routerhealth.backend.service.CopilotService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
public class CopilotControllerTest {

    @Autowired
    private CopilotService copilotService;

    @Test
    void testScenario1_SustainedBadRouter() {
        CopilotRequestDTO req = CopilotRequestDTO.builder()
                .routerId("R-1042")
                .question("Why is this router performing poorly?")
                .build();

        CopilotResponseDTO resp = copilotService.diagnose(req);

        assertThat(resp.getRouterId()).isEqualTo("R-1042");
        assertThat(resp.getStatus()).isIn("CRITICAL", "DEGRADED");
        assertThat(resp.getCause()).contains("packet loss");
        assertThat(resp.getEvidence()).contains("Average packet loss");
        assertThat(resp.getFix()).isNotBlank();
        System.out.println("Scenario 1 (R-1042 Bad Router) Copilot Diagnosis:\n" + resp);
    }

    @Test
    void testScenario2_HealthyRouter() {
        CopilotRequestDTO req = CopilotRequestDTO.builder()
                .routerId("R-1002")
                .question("Is this router healthy?")
                .build();

        CopilotResponseDTO resp = copilotService.diagnose(req);

        assertThat(resp.getRouterId()).isEqualTo("R-1002");
        assertThat(resp.getStatus()).isEqualTo("HEALTHY");
        assertThat(resp.getCause()).contains("Optimal");
        System.out.println("Scenario 2 (R-1002 Healthy Router) Copilot Diagnosis:\n" + resp);
    }

    @Test
    void testScenario3_ComplaintOnlyHealthyRouter() {
        CopilotRequestDTO req = CopilotRequestDTO.builder()
                .routerId("R-1008")
                .question("What is wrong with R-1008?")
                .build();

        CopilotResponseDTO resp = copilotService.diagnose(req);

        assertThat(resp.getRouterId()).isEqualTo("R-1008");
        assertThat(resp.getStatus()).isEqualTo("HEALTHY_WITH_COMPLAINTS");
        assertThat(resp.getFix()).contains("User education");
        System.out.println("Scenario 3 (R-1008 Complaint Router) Copilot Diagnosis:\n" + resp);
    }

    @Test
    void testScenario4_NotFoundRouter() {
        CopilotRequestDTO req = CopilotRequestDTO.builder()
                .routerId("R-9999")
                .question("Check non existent router")
                .build();

        assertThatThrownBy(() -> copilotService.diagnose(req))
                .isInstanceOf(RouterNotFoundException.class)
                .hasMessageContaining("not found");
    }
}
