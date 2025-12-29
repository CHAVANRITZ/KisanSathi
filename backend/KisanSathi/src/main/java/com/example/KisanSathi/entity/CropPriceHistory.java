package com.example.KisanSathi.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "crop_price_history")
public class CropPriceHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String state;
    private String district;
    private String market;
    private String commodity;
    private String variety;

    @Column(name = "min_price")
    private double minPrice;

    @Column(name = "max_price")
    private double maxPrice;

    @Column(name = "modal_price")
    private double modalPrice;

    @Column(name = "arrival_date")
    private LocalDate arrivalDate;

    @Column(name = "data_updated_at")
    private LocalDateTime dataUpdatedAt;

    // ✅ No-arg constructor (required by JPA)
    public CropPriceHistory() {}

    // ✅ Optional constructor (WITHOUT id)
    public CropPriceHistory(String state, String district, String market,
                            String commodity, String variety,
                            double minPrice, double maxPrice,
                            double modalPrice, LocalDate arrivalDate,
                            LocalDateTime dataUpdatedAt) {
        this.state = state;
        this.district = district;
        this.market = market;
        this.commodity = commodity;
        this.variety = variety;
        this.minPrice = minPrice;
        this.maxPrice = maxPrice;
        this.modalPrice = modalPrice;
        this.arrivalDate = arrivalDate;
        this.dataUpdatedAt = dataUpdatedAt;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getDistrict() {
        return district;
    }

    public void setDistrict(String district) {
        this.district = district;
    }

    public String getMarket() {
        return market;
    }

    public void setMarket(String market) {
        this.market = market;
    }

    public String getCommodity() {
        return commodity;
    }

    public void setCommodity(String commodity) {
        this.commodity = commodity;
    }

    public String getVariety() {
        return variety;
    }

    public void setVariety(String variety) {
        this.variety = variety;
    }

    public double getMinPrice() {
        return minPrice;
    }

    public void setMinPrice(double minPrice) {
        this.minPrice = minPrice;
    }

    public double getMaxPrice() {
        return maxPrice;
    }

    public void setMaxPrice(double maxPrice) {
        this.maxPrice = maxPrice;
    }

    public double getModalPrice() {
        return modalPrice;
    }

    public void setModalPrice(double modalPrice) {
        this.modalPrice = modalPrice;
    }

    public LocalDate getArrivalDate() {
        return arrivalDate;
    }

    public void setArrivalDate(LocalDate arrivalDate) {
        this.arrivalDate = arrivalDate;
    }

    public LocalDateTime getDataUpdatedAt() {
        return dataUpdatedAt;
    }

    public void setDataUpdatedAt(LocalDateTime dataUpdatedAt) {
        this.dataUpdatedAt = dataUpdatedAt;
    }
}
