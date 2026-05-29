package com.whatanimal.service;

import com.whatanimal.dao.SubmissionDao;
import com.whatanimal.model.RankResponse;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
public class RankService {

    private final SubmissionDao dao;

    private static final long CACHE_TTL_MS = 5 * 60 * 1000;
    private final ConcurrentHashMap<String, CacheEntry<RankResponse>> cache = new ConcurrentHashMap<>();

    public RankService(SubmissionDao dao) {
        this.dao = dao;
    }

    public RankResponse getLeaderboard(String period) {
        String key = "rank:" + (period != null ? period : "all");
        CacheEntry<RankResponse> entry = cache.get(key);
        if (entry != null && !entry.expired()) {
            return entry.value;
        }

        RankResponse response = new RankResponse();
        response.setTotal(dao.getTotalCount());
        response.setPeriod(period != null ? period : "all");

        List<Map<String, Object>> rawList;

        if ("week".equals(period)) {
            String since = LocalDateTime.now().minusWeeks(1)
                .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
            rawList = dao.getLeaderboardByPeriod(since);
        } else if ("month".equals(period)) {
            String since = LocalDateTime.now().minusMonths(1)
                .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
            rawList = dao.getLeaderboardByPeriod(since);
        } else {
            rawList = dao.getLeaderboard();
        }

        List<RankResponse.RankItem> leaderboard = rawList.stream().map(row -> {
            RankResponse.RankItem item = new RankResponse.RankItem();
            item.setType((String) row.get("type"));
            item.setCount(((Number) row.get("count")).longValue());
            item.setPercentage(((Number) row.get("percentage")).doubleValue());
            return item;
        }).collect(Collectors.toList());

        response.setLeaderboard(leaderboard);
        cache.put(key, new CacheEntry<>(response));
        return response;
    }

    public void invalidateCache() {
        cache.clear();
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
