package com.moviesummarizer.service;

import com.moviesummarizer.model.User;
import com.moviesummarizer.repo.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {
    private final UserRepository users;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public AuthService(UserRepository users){ this.users = users; }

    public User register(String name, String email, String password){
        User u = new User();
        u.setName(name);
        u.setEmail(email);
        u.setPasswordHash(encoder.encode(password));
        u.setAdmin(false);
        return users.save(u);
    }

    public Optional<User> authenticate(String email, String password){
        return users.findByEmail(email).filter(u -> encoder.matches(password, u.getPasswordHash()));
    }
}
