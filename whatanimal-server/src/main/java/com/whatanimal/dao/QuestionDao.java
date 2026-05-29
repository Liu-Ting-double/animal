package com.whatanimal.dao;

import com.whatanimal.model.Question;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class QuestionDao {

    private final JdbcTemplate jdbc;

    public QuestionDao(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private final RowMapper<Question> rowMapper = (rs, rowNum) -> {
        Question q = new Question();
        q.setId(rs.getInt("id"));
        q.setQuestionText(rs.getString("question_text"));
        q.setOptions(rs.getString("options"));
        q.setHidden(rs.getInt("is_hidden") == 1);
        q.setTriggerCondition(rs.getString("trigger_condition"));
        q.setSortOrder(rs.getInt("sort_order"));
        return q;
    };

    public List<Question> findAll() {
        return jdbc.query(
            "SELECT * FROM questions ORDER BY sort_order, id", rowMapper
        );
    }

    public List<Question> findVisible() {
        return jdbc.query(
            "SELECT * FROM questions WHERE is_hidden = 0 ORDER BY sort_order, id", rowMapper
        );
    }

    public List<Question> findHidden() {
        return jdbc.query(
            "SELECT * FROM questions WHERE is_hidden = 1 ORDER BY sort_order, id", rowMapper
        );
    }

    public Question findById(int id) {
        List<Question> list = jdbc.query(
            "SELECT * FROM questions WHERE id = ?", rowMapper, id
        );
        return list.isEmpty() ? null : list.get(0);
    }

    public int insert(Question q) {
        return jdbc.update(
            "INSERT INTO questions (id, question_text, options, is_hidden, trigger_condition, sort_order) VALUES (?, ?, ?, ?, ?, ?)",
            q.getId(), q.getQuestionText(), q.getOptions(),
            q.isHidden() ? 1 : 0, q.getTriggerCondition(), q.getSortOrder()
        );
    }

    public int update(Question q) {
        return jdbc.update(
            "UPDATE questions SET question_text = ?, options = ?, is_hidden = ?, trigger_condition = ?, sort_order = ? WHERE id = ?",
            q.getQuestionText(), q.getOptions(),
            q.isHidden() ? 1 : 0, q.getTriggerCondition(), q.getSortOrder(),
            q.getId()
        );
    }

    public int deleteById(int id) {
        return jdbc.update("DELETE FROM questions WHERE id = ?", id);
    }

    public int getMaxId() {
        Integer max = jdbc.queryForObject("SELECT COALESCE(MAX(id), 0) FROM questions", Integer.class);
        return max != null ? max : 0;
    }

    public int getCount() {
        Integer count = jdbc.queryForObject("SELECT COUNT(*) FROM questions", Integer.class);
        return count != null ? count : 0;
    }
}
