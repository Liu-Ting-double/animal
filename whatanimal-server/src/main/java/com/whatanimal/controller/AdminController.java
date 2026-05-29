package com.whatanimal.controller;

import com.whatanimal.dao.SubmissionDao;
import com.whatanimal.model.Submission;
import com.whatanimal.service.StatsService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final SubmissionDao dao;
    private final StatsService statsService;

    @Value("${app.admin-token}")
    private String adminToken;

    public AdminController(SubmissionDao dao, StatsService statsService) {
        this.dao = dao;
        this.statsService = statsService;
    }



    @PostMapping("/auth")
    public ResponseEntity<Map<String, Object>> auth(@RequestBody Map<String, String> body) {
        String token = body.get("token");
        if (adminToken.equals(token)) {
            return ResponseEntity.ok(Map.of("success", true));
        }
        return ResponseEntity.status(401).body(Map.of("error", "Invalid token"));
    }

    @GetMapping("/submissions")
    public ResponseEntity<Map<String, Object>> listSubmissions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            HttpServletRequest request) {
        String err = checkToken(request);
        if (err != null) return ResponseEntity.status(401).body(Map.of("error", err));

        List<Submission> items = dao.findAll(page, size);
        long total = dao.getTotalCount();
        return ResponseEntity.ok(Map.of(
            "items", items,
            "total", total,
            "page", page,
            "size", size
        ));
    }

    @DeleteMapping("/submissions/{id}")
    public ResponseEntity<Map<String, Object>> deleteSubmission(
            @PathVariable long id,
            HttpServletRequest request) {
        String err = checkToken(request);
        if (err != null) return ResponseEntity.status(401).body(Map.of("error", err));

        Submission found = dao.findById(id);
        if (found == null) {
            return ResponseEntity.status(404).body(Map.of("error", "Not found"));
        }
        dao.deleteById(id);
        statsService.invalidateCache();
        return ResponseEntity.ok(Map.of("success", true));
    }

    private String checkToken(HttpServletRequest request) {
        String token = request.getHeader("X-Admin-Token");
        if (!adminToken.equals(token)) {
            return "Unauthorized";
        }
        return null;
    }
}
