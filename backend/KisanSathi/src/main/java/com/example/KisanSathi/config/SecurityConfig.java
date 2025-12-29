package com.example.KisanSathi.config;

import com.example.KisanSathi.entity.LoginDetails;
import com.example.KisanSathi.repository.Kisanrepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.NoOpPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

import java.util.List;

@Configuration
public class SecurityConfig {

    @Autowired
    private Kisanrepo kisanrepo;

    // 1️⃣ Load users from DB
    @Bean
    public UserDetailsService userDetailsService() {
        return username -> {
            LoginDetails user = kisanrepo.findByEmail(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            return new User(
                    user.getEmail(),
                    user.getPassword(),
                    List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole()))
            );
        };
    }

    // 2️⃣ Password encoder (PLAIN TEXT for project simplicity)
    @Bean
    public PasswordEncoder passwordEncoder() {
        return NoOpPasswordEncoder.getInstance();
    }

    // 3️⃣ Security rules
    
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth
                // 🔓 ALLOW LOGIN API
                .requestMatchers("/api/auth/**").permitAll()

                // 🔐 ROLE-BASED APIs (future use)
                .requestMatchers("/admin/**").hasRole("ADMIN")
                .requestMatchers("/api/dashboard/**").hasAnyRole("ADMIN", "FARMER")

                // 🔓 allow everything else for now (frontend routing)
                .anyRequest().permitAll()
            )

            // ❌ DO NOT USE httpBasic with React
            .httpBasic(httpBasic -> httpBasic.disable());

        return http.build();
    }

}
