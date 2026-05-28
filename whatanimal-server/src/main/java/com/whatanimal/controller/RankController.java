package com.whatanimal.controller;

import com.whatanimal.model.RankResponse;
import com.whatanimal.service.RankService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/rank")
public class RankController {

    private final RankService rankService;

    public RankController(RankService rankService) {
        this.rankService = rankService;
    }

    @GetMapping
    public ResponseEntity<RankResponse> getLeaderboard(
            @RequestParam(required = false) String period) {
        try {
            RankResponse response = rankService.getLeaderboard(period);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of(
            "status", "ok",
            "time", java.time.Instant.now().toString()
        ));
    }
}
