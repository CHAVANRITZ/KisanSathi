package com.example.KisanSathi.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.KisanSathi.entity.CropPriceHistory;
import com.example.KisanSathi.service.AgmarknetService;

@RestController
public class AgmarknetController {

    @Autowired
    private AgmarknetService agmarknetService;

    @GetMapping("/test/agmarknet")
    public List<CropPriceHistory> testAgmarknet() throws Exception {

        return agmarknetService.fetchData(
                "Nashik",
                LocalDate.now().minusDays(10),
                LocalDate.now()
        );
    }
}
