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

    // ===================== 基础 CRUD =====================

    public int insert(Submission submission) {
        return jdbc.update(
            "INSERT INTO submissions (type, scores, lmh, ip_hash) VALUES (?, ?, ?, ?)",
            submission.getType(),
            submission.getScores(),
            submission.getLmh(),
            submission.getIpHash()
        );
    }

    public Submission findById(long id) {
        List<Submission> list = jdbc.query(
            "SELECT * FROM submissions WHERE id = ?", rowMapper, id
        );
        return list.isEmpty() ? null : list.get(0);
    }

    public int deleteById(long id) {
        return jdbc.update("DELETE FROM submissions WHERE id = ?", id);
    }

    public long getTotalCount() {
        Long count = jdbc.queryForObject("SELECT COUNT(*) FROM submissions", Long.class);
        return count != null ? count : 0;
    }

    // ===================== 排行榜 =====================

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

    public int checkDuplicate(String ipHash, int cooldownHours) {
        Integer count = jdbc.queryForObject(
            "SELECT COUNT(*) FROM submissions " +
            "WHERE ip_hash = ? AND created_at >= datetime('now', '-' || ? || ' hours')",
            Integer.class, ipHash, cooldownHours
        );
        return count != null ? count : 0;
    }

    // ===================== 统计 =====================

    /** 按时间段统计各人格类型数量 */
    public List<Map<String, Object>> getTypeDistribution(String since) {
        if (since == null) {
            return jdbc.queryForList(
                "SELECT type, COUNT(*) as count FROM submissions GROUP BY type ORDER BY count DESC"
            );
        }
        return jdbc.queryForList(
            "SELECT type, COUNT(*) as count FROM submissions " +
            "WHERE created_at >= ? GROUP BY type ORDER BY count DESC", since
        );
    }

    /** 查询某个人格所有提交的平均维度分数 */
    public Map<String, Object> getAvgScoresByType(String type) {
        List<Map<String, Object>> rows = jdbc.queryForList(
            "SELECT scores FROM submissions WHERE type = ?", type
        );
        if (rows.isEmpty()) return null;

        String[] keys = {"S1","S2","S3","Em1","Em2","Em3","So1","So2","So3","Ac1","Ac2","Ac3","M1","M2","M3"};
        double[] sums = new double[15];
        int count = 0;

        for (Map<String, Object> row : rows) {
            String scoresJson = (String) row.get("scores");
            if (scoresJson == null) continue;
            try {
                @SuppressWarnings("unchecked")
                Map<String, Object> scores = new com.fasterxml.jackson.databind.ObjectMapper()
                    .readValue(scoresJson, Map.class);
                for (int i = 0; i < keys.length; i++) {
                    Object v = scores.get(keys[i]);
                    if (v instanceof Number n) sums[i] += n.doubleValue();
                }
                count++;
            } catch (Exception ignored) {}
        }

        if (count == 0) return null;

        var result = new java.util.LinkedHashMap<String, Object>();
        result.put("type", type);
        result.put("count", count);
        var avgScores = new java.util.LinkedHashMap<String, Double>();
        for (int i = 0; i < keys.length; i++) {
            avgScores.put(keys[i], Math.round(sums[i] / count * 100.0) / 100.0);
        }
        result.put("avgScores", avgScores);
        return result;
    }

    // ===================== 管理 =====================

    /** 分页查看原始提交记录 */
    public List<Submission> findAll(int page, int size) {
        int offset = page * size;
        return jdbc.query(
            "SELECT * FROM submissions ORDER BY created_at DESC LIMIT ? OFFSET ?",
            rowMapper, size, offset
        );
    }
}
