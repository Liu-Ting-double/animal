package com.whatanimal.controller;

import com.whatanimal.config.AdminHelper;
import com.whatanimal.dao.QuestionDao;
import com.whatanimal.model.Question;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@RestController
public class QuestionController {

    private final QuestionDao dao;
    private final AdminHelper adminHelper;

    private static final long CACHE_TTL_MS = 10 * 60 * 1000;
    private volatile Map<String, Object> cachedQuestions;
    private volatile long cacheCreatedAt;

    public QuestionController(QuestionDao dao, AdminHelper adminHelper) {
        this.dao = dao;
        this.adminHelper = adminHelper;
    }

    @GetMapping("/api/questions")
    public ResponseEntity<Map<String, Object>> getQuestions() {
        if (cachedQuestions != null && System.currentTimeMillis() - cacheCreatedAt < CACHE_TTL_MS) {
            return ResponseEntity.ok(cachedQuestions);
        }
        List<Question> visible = dao.findVisible();
        List<Question> hidden = dao.findHidden();
        cachedQuestions = Map.of(
            "questions", visible,
            "hiddenQuestions", hidden
        );
        cacheCreatedAt = System.currentTimeMillis();
        return ResponseEntity.ok(cachedQuestions);
    }

    @GetMapping("/api/admin/questions")
    public ResponseEntity<Map<String, Object>> adminListQuestions(
            HttpServletRequest request) {
        if (!adminHelper.isValidToken(request)) {
            return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        }

        List<Question> all = dao.findAll();
        return ResponseEntity.ok(Map.of(
            "items", all,
            "total", all.size()
        ));
    }

    @PostMapping("/api/admin/questions")
    public ResponseEntity<Map<String, Object>> createQuestion(
            @RequestBody Question question,
            HttpServletRequest request) {
        if (!adminHelper.isValidToken(request)) {
            return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        }

        if (question.getQuestionText() == null || question.getOptions() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "questionText and options are required"));
        }
        if (question.getId() == 0) {
            question.setId(dao.getMaxId() + 1);
        }
        question.setSortOrder(question.getId());
        dao.insert(question);
        invalidateCache();
        return ResponseEntity.ok(Map.of("success", true, "id", question.getId()));
    }

    @PutMapping("/api/admin/questions/{id}")
    public ResponseEntity<Map<String, Object>> updateQuestion(
            @PathVariable int id,
            @RequestBody Question question,
            HttpServletRequest request) {
        if (!adminHelper.isValidToken(request)) {
            return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        }

        Question existing = dao.findById(id);
        if (existing == null) {
            return ResponseEntity.status(404).body(Map.of("error", "Not found"));
        }
        question.setId(id);
        if (question.getSortOrder() == 0) question.setSortOrder(existing.getSortOrder());
        dao.update(question);
        invalidateCache();
        return ResponseEntity.ok(Map.of("success", true));
    }

    @DeleteMapping("/api/admin/questions/{id}")
    public ResponseEntity<Map<String, Object>> deleteQuestion(
            @PathVariable int id,
            HttpServletRequest request) {
        if (!adminHelper.isValidToken(request)) {
            return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        }

        Question existing = dao.findById(id);
        if (existing == null) {
            return ResponseEntity.status(404).body(Map.of("error", "Not found"));
        }
        dao.deleteById(id);
        invalidateCache();
        return ResponseEntity.ok(Map.of("success", true));
    }

    private void invalidateCache() {
        cachedQuestions = null;
    }
}
