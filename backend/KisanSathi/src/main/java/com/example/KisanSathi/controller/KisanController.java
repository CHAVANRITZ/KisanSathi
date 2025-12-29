package com.example.KisanSathi.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.KisanSathi.entity.LoginDetails;
import com.example.KisanSathi.repository.Kisanrepo;
import com.example.KisanSathi.service.DashboardService;
import com.example.KisanSathi.entity.CropPriceHistory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;


@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api")
public class KisanController {

    @Autowired
    private Kisanrepo repo;

    @Autowired
    private DashboardService dashboardService;

    // ===============================
    // 1️⃣ EXISTING LOGIN FUNCTIONALITY
    // ===============================
    @PostMapping("/save")
    public LoginDetails saveData(@RequestBody LoginDetails L) {
        return repo.save(L);
    }

    // ===============================
    // 2️⃣ Cities (districts)
    // ===============================
    @GetMapping("/cities")
    public List<String> getCities() {
        return dashboardService.getAllCities();
    }

    // ===============================
    // 3️⃣ Markets (filtered by city)
    // ===============================
    @GetMapping("/markets")
    public List<String> getMarkets(
            @RequestParam(required = false) String city) {
        return dashboardService.getMarketsByCity(city);
    }

    // ===============================
    // 4️⃣ Commodities (filtered by city + market)
    // ===============================
    @GetMapping("/commodities")
    public List<String> getCommodities(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String market) {
        return dashboardService.getCommodities(city, market);
    }
    @GetMapping("/prices/history")
    public List<CropPriceHistory> getPriceHistory(
            @RequestParam String commodity,
            @RequestParam(required = false) String market,
            @RequestParam(required = false) String district
    ) {
        return dashboardService.getLast10DaysPrices(
                commodity,
                market,
                district
        );
    }
    @GetMapping("/markets/nearest")
    public List<String> getNearestMarkets(
            @RequestParam String commodity,
            @RequestParam double lat,
            @RequestParam double lon) {

        return dashboardService
                .getNearestMandis(commodity, lat, lon)
                .stream()
                .map(m -> m.getMarket())
                .toList();
    }


}
