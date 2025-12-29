package com.example.KisanSathi.controller;

import com.example.KisanSathi.dto.NearestMandiResponse;
import com.example.KisanSathi.entity.CropPriceHistory;
import com.example.KisanSathi.repository.CropPriceRepository;
import com.example.KisanSathi.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @Autowired
    private CropPriceRepository cropPriceRepository;

    // ===============================
    // 1️⃣ Last 10 Days Prices API
    // ===============================
    @GetMapping("/prices/last-10-days")
    public List<CropPriceHistory> last10DaysPrices(
            @RequestParam String commodity,
            @RequestParam(required = false) String market,
            @RequestParam(required = false) String district) {

        return dashboardService.getLast10DaysPrices(
                commodity,
                market,
                district
        );
    }

    // ===============================
    // 2️⃣ Filter by Crop + Market/District
    // ===============================
    @GetMapping("/prices/filter")
    public List<CropPriceHistory> filterPrices(
            @RequestParam String commodity,
            @RequestParam(required = false) String market,
            @RequestParam(required = false) String district) {

        if (market != null) {
            return cropPriceRepository
                    .findByCommodityAndMarket(commodity, market);
        }

        if (district != null) {
            return cropPriceRepository
                    .findByCommodityAndDistrict(commodity, district);
        }

        return List.of(); // safe fallback
    }

    // ===============================
    // 3️⃣ Nearest APMC (GPS-based)
    // ===============================
    @GetMapping("/nearest-mandis")
    public List<NearestMandiResponse> nearestMandis(
            @RequestParam String commodity,
            @RequestParam double lat,
            @RequestParam double lon) {

        return dashboardService.getNearestMandis(
                commodity, lat, lon);
    }
}
