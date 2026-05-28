package com.whatanimal.model;

import java.time.LocalDateTime;

public class Submission {
    private Long id;
    private String type;
    private String scores;
    private String lmh;
    private LocalDateTime createdAt;
    private String ipHash;

    public Submission() {}

    public Submission(String type, String scores, String lmh, String ipHash) {
        this.type = type;
        this.scores = scores;
        this.lmh = lmh;
        this.ipHash = ipHash;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getScores() { return scores; }
    public void setScores(String scores) { this.scores = scores; }
    public String getLmh() { return lmh; }
    public void setLmh(String lmh) { this.lmh = lmh; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public String getIpHash() { return ipHash; }
    public void setIpHash(String ipHash) { this.ipHash = ipHash; }
}
