package com.routerhealth.backend.controller;

import com.routerhealth.backend.dto.CopilotRequestDTO;
import com.routerhealth.backend.dto.CopilotResponseDTO;
import com.routerhealth.backend.service.CopilotService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/copilot")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class CopilotController {

    private final CopilotService copilotService;

    @PostMapping
    public ResponseEntity<CopilotResponseDTO> askCopilot(@RequestBody CopilotRequestDTO request) {
        CopilotResponseDTO response = copilotService.diagnose(request);
        return ResponseEntity.ok(response);
    }
}
