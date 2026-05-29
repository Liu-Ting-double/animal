package com.whatanimal.model;

import jakarta.validation.constraints.*;
import java.util.Map;

public class SubmitRequest {
    @NotBlank(message = "type must not be blank")
    private String type;

    @NotNull(message = "scores must not be null")
    private Map<String, Double> scores;

    @NotNull(message = "lmh must not be null")
    private Map<String, String> lmh;

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Map<String, Double> getScores() { return scores; }
    public void setScores(Map<String, Double> scores) { this.scores = scores; }
    public Map<String, String> getLmh() { return lmh; }
    public void setLmh(Map<String, String> lmh) { this.lmh = lmh; }
}
