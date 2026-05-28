package com.whatanimal.dao;

import com.whatanimal.model.Submission;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;

@Repository
public class SubmissionDao {

    private final JdbcTemplate jdbc;

    public SubmissionDao(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private final RowMapper<Submission> rowMapper = (rs, rowNum) -> {
        Submission s = new Submission();
        s.setId(rs.getLong("id"));
        s.setType(rs.getString("type"));
        s.setScores(rs.getString("scores"));
        s.setLmh(rs.getString("lmh"));
        s.setCreatedAt(rs.getTimestamp("created_at").toLocalDateTime());
        s.setIpHash(rs.getString("ip_hash"));
        return s;
    };

    public int insert(Submission submission) {
        return jdbc.update(
            "INSERT INTO submissions (type, scores, lmh, ip_hash) VALUES (?, ?, ?, ?)",
            submission.getType(),
            submission.getScores(),
            submission.getLmh(),
            submission.getIpHash()
        );
    }

    public List<Map<String, Object>> getLeaderboard() {
        return jdbc.queryForList(
            "SELECT type, COUNT(*) as count, " +
            "ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM submissions), 1) as percentage " +
            "FROM submissions GROUP BY type ORDER BY count DESC, type ASC"
        );
    }

    public List<Map<String, Object>> getLeaderboardByPeriod(String since) {
        return jdbc.queryForList(
            "SELECT type, COUNT(*) as count, " +
            "ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM submissions WHERE created_at >= ?), 1) as percentage " +
            "FROM submissions WHERE created_at >= ? GROUP BY type ORDER BY count DESC, type ASC",
            since, since
        );
    }

    public long getTotalCount() {
        Long count = jdbc.queryForObject("SELECT COUNT(*) FROM submissions", Long.class);
        return count != null ? count : 0;
    }

    public int checkDuplicate(String ipHash, int cooldownHours) {
        Integer count = jdbc.queryForObject(
            "SELECT COUNT(*) FROM submissions " +
            "WHERE ip_hash = ? AND created_at >= datetime('now', '-' || ? || ' hours')",
            Integer.class, ipHash, cooldownHours
        );
        return count != null ? count : 0;
    }
}
