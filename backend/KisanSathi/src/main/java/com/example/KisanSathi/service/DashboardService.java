package com.example.KisanSathi.service;

import com.example.KisanSathi.dto.NearestMandiResponse;
import com.example.KisanSathi.entity.CropPriceHistory;
import com.example.KisanSathi.model.ApmcLocation;
import com.example.KisanSathi.repository.CropPriceRepository;
import com.example.KisanSathi.util.GeoUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class DashboardService {

    @Autowired
    private CropPriceRepository repo;

    @Autowired
    private ApmcLocationService apmcLocationService;

    // ===============================
    // 1️⃣ Last 10 Days Prices
    // ===============================
    public List<CropPriceHistory> getLast10DaysPrices(
            String commodity,
            String market,
            String district) {

        return repo.findLatestPrices(
                commodity,
                market,
                district,
                PageRequest.of(0, 10)
        );
    }

    // ===============================
    // 2️⃣ Nearest APMC (GPS-based)
    // ===============================
    public List<NearestMandiResponse> getNearestMandis(
            String commodity,
            double farmerLat,
            double farmerLon) {

        List<CropPriceHistory> data =
                repo.findAllByCommodity(commodity);

        Map<String, CropPriceHistory> latestByMarket = new HashMap<>();

        for (CropPriceHistory c : data) {
            latestByMarket.putIfAbsent(c.getMarket(), c);
        }

        List<NearestMandiResponse> result = new ArrayList<>();

        for (CropPriceHistory c : latestByMarket.values()) {

            ApmcLocation loc =
                    apmcLocationService.getLocation(c.getMarket());

            if (loc == null) continue;

            double distance = GeoUtil.distanceKm(
                    farmerLat, farmerLon,
                    loc.getLatitude(), loc.getLongitude()
            );

            result.add(new NearestMandiResponse(
                    c.getMarket(),
                    c.getDistrict(),
                    distance,
                    c.getModalPrice()
            ));
        }

        result.sort(Comparator.comparingDouble(
                NearestMandiResponse::getDistanceKm));

        return result;
    }

    // ===============================
    // ✅ 3️⃣ All Commodities (for dropdown)
    // ===============================
    public List<String> getAllCommodities() {
        return repo.findDistinctCommodities();
    }
    
 // ===============================
 // 🔹 Dropdown services
 // ===============================
 public List<String> getAllCities() {
     return repo.findDistinctDistricts();
 }

 public List<String> getMarketsByCity(String district) {
     return repo.findDistinctMarkets(district);
 }

 public List<String> getCommodities(String district, String market) {
     return repo.findDistinctCommoditiesFiltered(district, market);
 }

}
