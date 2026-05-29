package com.whatanimal.controller;

import com.whatanimal.service.StatsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/stats")
public class StatsController {

    private final StatsService statsService;

    public StatsController(StatsService statsService) {
        this.statsService = statsService;
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getStats() {
        try {
            return ResponseEntity.ok(statsService.getStats());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/avg-scores")
    public ResponseEntity<Map<String, Object>> getAvgScores(@RequestParam String type) {
        try {
            Map<String, Object> result = statsService.getAvgScores(type);
            if (result == null) {
                return ResponseEntity.ok(Map.of("error", "No data for type: " + type));
            }
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
