package com.whatanimal.model;

import java.util.List;

public class RankResponse {
    private long total;
    private List<RankItem> leaderboard;
    private String period;

    public static class RankItem {
        private String type;
        private long count;
        private double percentage;

        public String getType() { return type; }
        public void setType(String type) { this.type = type; }
        public long getCount() { return count; }
        public void setCount(long count) { this.count = count; }
        public double getPercentage() { return percentage; }
        public void setPercentage(double percentage) { this.percentage = percentage; }
    }

    public long getTotal() { return total; }
    public void setTotal(long total) { this.total = total; }
    public List<RankItem> getLeaderboard() { return leaderboard; }
    public void setLeaderboard(List<RankItem> leaderboard) { this.leaderboard = leaderboard; }
    public String getPeriod() { return period; }
    public void setPeriod(String period) { this.period = period; }
}
