package com.whatanimal.controller;

import com.whatanimal.dao.QuestionDao;
import com.whatanimal.model.Question;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

@RestController
public class QuestionController {

    private final QuestionDao dao;

    @Value("${app.admin-token}")
    private String adminToken;

    public QuestionController(QuestionDao dao) {
        this.dao = dao;
    }

    // ===================== 公开接口（前端答题用） =====================

    @GetMapping("/api/questions")
    public ResponseEntity<Map<String, Object>> getQuestions() {
        try {
            List<Question> visible = dao.findVisible();
            List<Question> hidden = dao.findHidden();
            return ResponseEntity.ok(Map.of(
                "questions", visible,
                "hiddenQuestions", hidden
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    // ===================== 管理接口 =====================

    @GetMapping("/api/admin/questions")
    public ResponseEntity<Map<String, Object>> adminListQuestions(
            HttpServletRequest request) {
        String err = checkToken(request);
        if (err != null) return ResponseEntity.status(401).body(Map.of("error", err));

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
        String err = checkToken(request);
        if (err != null) return ResponseEntity.status(401).body(Map.of("error", err));

        if (question.getQuestionText() == null || question.getOptions() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "questionText and options are required"));
        }
        if (question.getId() == 0) {
            question.setId(dao.getMaxId() + 1);
        }
        question.setSortOrder(question.getId());
        dao.insert(question);
        return ResponseEntity.ok(Map.of("success", true, "id", question.getId()));
    }

    @PutMapping("/api/admin/questions/{id}")
    public ResponseEntity<Map<String, Object>> updateQuestion(
            @PathVariable int id,
            @RequestBody Question question,
            HttpServletRequest request) {
        String err = checkToken(request);
        if (err != null) return ResponseEntity.status(401).body(Map.of("error", err));

        Question existing = dao.findById(id);
        if (existing == null) {
            return ResponseEntity.status(404).body(Map.of("error", "Not found"));
        }
        question.setId(id);
        if (question.getSortOrder() == 0) question.setSortOrder(existing.getSortOrder());
        dao.update(question);
        return ResponseEntity.ok(Map.of("success", true));
    }

    @DeleteMapping("/api/admin/questions/{id}")
    public ResponseEntity<Map<String, Object>> deleteQuestion(
            @PathVariable int id,
            HttpServletRequest request) {
        String err = checkToken(request);
        if (err != null) return ResponseEntity.status(401).body(Map.of("error", err));

        Question existing = dao.findById(id);
        if (existing == null) {
            return ResponseEntity.status(404).body(Map.of("error", "Not found"));
        }
        dao.deleteById(id);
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
