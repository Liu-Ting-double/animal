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
        return ResponseEntity.ok(statsService.getStats());
    }

    @GetMapping("/avg-scores")
    public ResponseEntity<Map<String, Object>> getAvgScores(@RequestParam String type) {
        if (type == null || type.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "type parameter is required"));
        }
        Map<String, Object> result = statsService.getAvgScores(type.trim().toUpperCase());
        if (result == null) {
            return ResponseEntity.ok(Map.of("error", "No data for type: " + type));
        }
        return ResponseEntity.ok(result);
    }
}
