package com.example.KisanSathi.model;

public class ApmcLocation {

    private String market;
    private String district;
    private double latitude;
    private double longitude;

    public ApmcLocation(String market, String district,
                        double latitude, double longitude) {
        this.market = market;
        this.district = district;
        this.latitude = latitude;
        this.longitude = longitude;
    }

    public String getMarket() {
        return market;
    }

    public String getDistrict() {
        return district;
    }

    public double getLatitude() {
        return latitude;
    }

    public double getLongitude() {
        return longitude;
    }
}
