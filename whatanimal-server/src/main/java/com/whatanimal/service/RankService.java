package com.whatanimal.service;

import com.whatanimal.dao.SubmissionDao;
import com.whatanimal.model.RankResponse;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class RankService {

    private final SubmissionDao dao;

    public RankService(SubmissionDao dao) {
        this.dao = dao;
    }

    public RankResponse getLeaderboard(String period) {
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
        return response;
    }
}
