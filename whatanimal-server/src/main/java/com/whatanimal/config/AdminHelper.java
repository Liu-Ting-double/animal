package com.whatanimal.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import jakarta.servlet.http.HttpServletRequest;

@Component
public class AdminHelper {

    @Value("${app.admin-token}")
    private String adminToken;

    public boolean isValidToken(HttpServletRequest request) {
        String token = request.getHeader("X-Admin-Token");
        return adminToken.equals(token);
    }

    public boolean isValidToken(String token) {
        return adminToken.equals(token);
    }
}
