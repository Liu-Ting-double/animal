package com.whatanimal.service;

import com.whatanimal.dao.SubmissionDao;
import com.whatanimal.model.SubmitRequest;
import com.whatanimal.model.Submission;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

@Service
public class SubmitService {

    private final SubmissionDao dao;
    private final RankService rankService;
    private final StatsService statsService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${app.dedup.enabled:true}")
    private boolean dedupEnabled;

    @Value("${app.dedup.cooldown-hours:24}")
    private int cooldownHours;

    public SubmitService(SubmissionDao dao, RankService rankService, StatsService statsService) {
        this.dao = dao;
        this.rankService = rankService;
        this.statsService = statsService;
    }

    public void submit(SubmitRequest request, String ip) throws Exception {
        if (request.getType() == null || request.getScores() == null || request.getLmh() == null) {
            throw new IllegalArgumentException("Missing required fields");
        }

        String ipHash = md5(ip);

        if (dedupEnabled) {
            int dupCount = dao.checkDuplicate(ipHash, cooldownHours);
            if (dupCount > 0) {
                throw new RuntimeException("Already submitted within 24 hours");
            }
        }

        String scoresJson = objectMapper.writeValueAsString(request.getScores());
        String lmhJson = objectMapper.writeValueAsString(request.getLmh());

        Submission submission = new Submission(request.getType(), scoresJson, lmhJson, ipHash);
        dao.insert(submission);
        rankService.invalidateCache();
        statsService.invalidateCache();
    }

    private String md5(String input) {
        try {
            MessageDigest md = MessageDigest.getInstance("MD5");
            byte[] digest = md.digest(input.getBytes());
            StringBuilder sb = new StringBuilder();
            for (byte b : digest) {
                sb.append(String.format("%02x", b));
            }
            return sb.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException(e);
        }
    }
}
