package com.moviesummarizer.web;

import com.moviesummarizer.model.User;
import com.moviesummarizer.service.AuthService;
import com.moviesummarizer.web.dto.AuthDtos;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class AuthController {
    private final AuthService authService;
    public AuthController(AuthService authService){ this.authService = authService; }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody AuthDtos.RegisterRequest req){
        authService.register(req.name, req.email, req.password);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthDtos.LoginRequest req){
        return authService.authenticate(req.email, req.password)
                .<ResponseEntity<?>>map(u -> ResponseEntity.ok(new AuthDtos.TokenResponse("demo-token")))
                .orElseGet(() -> ResponseEntity.status(401).body("Invalid credentials"));
    }
}
