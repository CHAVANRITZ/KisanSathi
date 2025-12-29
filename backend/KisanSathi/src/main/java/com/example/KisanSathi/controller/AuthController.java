package com.example.KisanSathi.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.KisanSathi.dto.LoginRequest;
import com.example.KisanSathi.dto.LoginResponse;
import com.example.KisanSathi.entity.LoginDetails;
import com.example.KisanSathi.repository.Kisanrepo;
import com.example.KisanSathi.dto.LoginResponse;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private Kisanrepo repo;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
    	
    	System.out.println("EMAIL: [" + request.getEmail() + "]");
    	System.out.println("PASSWORD: [" + request.getPassword() + "]");


        LoginDetails user = repo.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(request.getPassword())) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid password");
        }

        // DEMO TOKEN (sufficient for college project)
        String token = "demo-token-" + user.getEmail();

        return ResponseEntity.ok(
                new LoginResponse(token, user.getRole())
        );
    }
}
