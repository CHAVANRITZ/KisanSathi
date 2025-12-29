package com.example.KisanSathi.dto;

public class NearestMandiResponse {

    private String market;
    private String district;
    private double distanceKm;
    private double modalPrice;

    public NearestMandiResponse(
            String market,
            String district,
            double distanceKm,
            double modalPrice) {
        this.market = market;
        this.district = district;
        this.distanceKm = distanceKm;
        this.modalPrice = modalPrice;
    }

    public String getMarket() {
        return market;
    }

    public String getDistrict() {
        return district;
    }

    public double getDistanceKm() {
        return distanceKm;
    }

    public double getModalPrice() {
        return modalPrice;
    }
}
