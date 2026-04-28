package com.reliefconnect.backend.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.reliefconnect.backend.entity.User;
import com.reliefconnect.backend.repository.UserRepository;
import com.reliefconnect.backend.security.JwtUtil;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody AuthRequest authRequest) {
        User user = new User();
        user.setName(authRequest.getName());
        user.setEmail(authRequest.getEmail().trim().toLowerCase());
        user.setPassword(authRequest.getPassword().trim());
        user.setRole((authRequest.getRole() == null || authRequest.getRole().isEmpty()) ? "Donor" : authRequest.getRole());
        try {
            User saved = userRepository.save(user);
            String token = jwtUtil.generateToken(saved.getEmail(), saved.getRole(), saved.getId());
            Map<String, Object> response = new HashMap<>();
            response.put("user", Map.of("id", saved.getId(), "name", saved.getName(), "email", saved.getEmail(), "role", saved.getRole()));
            response.put("token", token);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Registration failed: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody AuthRequest authRequest) {
        String email = authRequest.getEmail().trim().toLowerCase();
        String rawPassword = authRequest.getPassword().trim();

        User existingUser = userRepository
                .findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));

        if (!existingUser.checkPassword(rawPassword)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid password");
        }

        String token = jwtUtil.generateToken(existingUser.getEmail(), existingUser.getRole(), existingUser.getId());
        Map<String, Object> response = new HashMap<>();
        response.put("user", Map.of("id", existingUser.getId(), "name", existingUser.getName(), "email", existingUser.getEmail(), "role", existingUser.getRole()));
        response.put("token", token);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        return ResponseEntity.ok(user);
    }
}