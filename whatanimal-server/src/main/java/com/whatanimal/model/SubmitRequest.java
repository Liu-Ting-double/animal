package com.whatanimal.model;

import java.util.Map;

public class SubmitRequest {
    private String type;
    private Map<String, Double> scores;
    private Map<String, String> lmh;

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Map<String, Double> getScores() { return scores; }
    public void setScores(Map<String, Double> scores) { this.scores = scores; }
    public Map<String, String> getLmh() { return lmh; }
    public void setLmh(Map<String, String> lmh) { this.lmh = lmh; }
}
