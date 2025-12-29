package com.example.KisanSathi.repository;

import com.example.KisanSathi.entity.LoginDetails;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface Kisanrepo extends JpaRepository<LoginDetails, String> {

    Optional<LoginDetails> findByEmail(String email);
}
