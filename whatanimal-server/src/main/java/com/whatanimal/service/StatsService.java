package com.whatanimal.service;

import com.whatanimal.dao.SubmissionDao;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class StatsService {

    private final SubmissionDao dao;

    private static final long CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
    private final ConcurrentHashMap<String, CacheEntry<?>> cache = new ConcurrentHashMap<>();

    public StatsService(SubmissionDao dao) {
        this.dao = dao;
    }

    @SuppressWarnings("unchecked")
    private <T> T cached(String key, java.util.function.Supplier<T> loader) {
        CacheEntry<?> entry = cache.get(key);
        if (entry != null && !entry.expired()) {
            return (T) entry.value;
        }
        T value = loader.get();
        cache.put(key, new CacheEntry<>(value));
        return value;
    }

    public Map<String, Object> getStats() {
        return cached("stats", () -> {
            long total = dao.getTotalCount();
            List<Map<String, Object>> distribution = dao.getTypeDistribution(null);

            String weekSince = LocalDateTime.now().minusWeeks(1)
                .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
            String monthSince = LocalDateTime.now().minusMonths(1)
                .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));

            List<Map<String, Object>> weekDist = dao.getTypeDistribution(weekSince);
            List<Map<String, Object>> monthDist = dao.getTypeDistribution(monthSince);

            String hotWeek = extractTop(weekDist);
            String hotMonth = extractTop(monthDist);

            Map<String, Object> result = new LinkedHashMap<>();
            result.put("total", total);
            result.put("distribution", distribution);
            result.put("hotWeek", hotWeek);
            result.put("hotMonth", hotMonth);
            return result;
        });
    }

    public Map<String, Object> getAvgScores(String type) {
        return cached("avg:" + type, () -> dao.getAvgScoresByType(type));
    }

    public void invalidateCache() {
        cache.clear();
    }

    private String extractTop(List<Map<String, Object>> dist) {
        if (dist == null || dist.isEmpty()) return null;
        return (String) dist.get(0).get("type");
    }

    private static class CacheEntry<T> {
        final T value;
        final long createdAt;

        CacheEntry(T value) {
            this.value = value;
            this.createdAt = System.currentTimeMillis();
        }

        boolean expired() {
            return System.currentTimeMillis() - createdAt > CACHE_TTL_MS;
        }
    }
}
