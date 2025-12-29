package com.example.KisanSathi.service;

import com.example.KisanSathi.model.ApmcLocation;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.io.FileReader;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ApmcLocationService {

    private final Map<String, ApmcLocation> locationMap = new HashMap<>();

    @PostConstruct
    public void loadApmcLocations() {
        try {
            FileReader reader = new FileReader("data/apmc_locations.csv");

            CSVParser parser = CSVFormat.DEFAULT
                    .withFirstRecordAsHeader()
                    .withIgnoreHeaderCase()
                    .withTrim()
                    .parse(reader);

            for (CSVRecord record : parser) {

                ApmcLocation location = new ApmcLocation(
                        record.get("Market"),
                        record.get("District"),
                        Double.parseDouble(record.get("Latitude")),
                        Double.parseDouble(record.get("Longitude"))
                );

                // store with normalized key
                locationMap.put(normalize(location.getMarket()), location);
            }

            System.out.println("Loaded APMC locations: " + locationMap.size());

        } catch (Exception e) {
            System.err.println("Failed to load APMC locations: " + e.getMessage());
        }
    }

    public ApmcLocation getLocation(String market) {
        return locationMap.get(normalize(market));
    }

    // ✅ NEW METHOD (THIS FIXES YOUR ERROR)
    public List<String> getAllMarketNames() {
        return locationMap.values().stream()
                .map(ApmcLocation::getMarket)
                .filter(m -> m != null && !m.isBlank())
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }

    // Normalize market names to avoid mismatch issues
    private String normalize(String value) {
        if (value == null) return null;

        return value
                .toLowerCase()
                .replaceAll("\\s+", "")
                .replace("(", "")
                .replace(")", "");
    }
}
