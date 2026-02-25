package com.heartdisease.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.FirebaseToken;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Instant;
import java.util.List;
import java.util.Map;

public class FirebaseTokenFilter extends OncePerRequestFilter {

    private static final String AUTHORIZATION_HEADER = "Authorization";
    private static final String BEARER_PREFIX = "Bearer ";
    private static final String USER_ID_HEADER = "X-User-ID";
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getServletPath();
        String method = request.getMethod();
        return "OPTIONS".equalsIgnoreCase(method)
                || path.equals("/api/health")
                || path.equals("/api/users")
                || path.startsWith("/api/doctors/");
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {

        String authHeader = request.getHeader(AUTHORIZATION_HEADER);

        if (authHeader != null && authHeader.startsWith(BEARER_PREFIX)) {
            String idToken = authHeader.substring(BEARER_PREFIX.length()).trim();
            try {
                FirebaseToken decodedToken = FirebaseAuth.getInstance().verifyIdToken(idToken);
                String uid = decodedToken.getUid();
                UserContext.setUid(uid);
                authenticate(uid);
                filterChain.doFilter(request, response);
            } catch (FirebaseAuthException ex) {
                writeUnauthorized(response, "Invalid or expired Firebase token");
            } finally {
                UserContext.clear();
                SecurityContextHolder.clearContext();
            }
            return;
        }

        String userId = request.getHeader(USER_ID_HEADER);
        if (userId != null && !userId.isBlank()) {
            UserContext.setUid(userId);
            authenticate(userId);
            try {
                filterChain.doFilter(request, response);
            } finally {
                UserContext.clear();
                SecurityContextHolder.clearContext();
            }
            return;
        }

        writeUnauthorized(response, "Missing Authorization or X-User-ID header");
    }

    private void authenticate(String uid) {
        UsernamePasswordAuthenticationToken auth = new UsernamePasswordAuthenticationToken(uid, null, List.of());
        SecurityContextHolder.getContext().setAuthentication(auth);
    }

    private void writeUnauthorized(HttpServletResponse response, String message) throws IOException {
        response.setStatus(HttpStatus.UNAUTHORIZED.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        Map<String, Object> body = Map.of(
                "error", message,
                "status", HttpStatus.UNAUTHORIZED.value(),
                "timestamp", Instant.now().toString());
        objectMapper.writeValue(response.getWriter(), body);
    }
}
