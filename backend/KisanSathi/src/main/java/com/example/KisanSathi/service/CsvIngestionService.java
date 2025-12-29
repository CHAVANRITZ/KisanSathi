package com.example.KisanSathi.service;

import com.example.KisanSathi.entity.CropPriceHistory;
import com.example.KisanSathi.repository.CropPriceRepository;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class CsvIngestionService {

    @Autowired
    private CropPriceRepository repo;

    // ✅ CSV uses dd-MM-yyyy
    private static final DateTimeFormatter CSV_DATE_FORMAT =
            DateTimeFormatter.ofPattern("dd-MM-yyyy");

    public void importAllCsvFromFolder(String folderPath) throws Exception {

        File folder = new File(folderPath);

        if (!folder.exists() || !folder.isDirectory()) {
            throw new RuntimeException("CSV folder not found: " + folderPath);
        }

        // ✅ Demo-safe: clear old data
        repo.deleteAll();

        File[] files = folder.listFiles((dir, name) -> name.toLowerCase().endsWith(".csv"));

        if (files == null || files.length == 0) {
            throw new RuntimeException("No CSV files found in " + folderPath);
        }

        for (File file : files) {
            importSingleCsv(file);
        }
    }

    private void importSingleCsv(File file) throws Exception {

        BufferedReader reader = new BufferedReader(new FileReader(file));

        // ✅ Skip first line (report title)
        reader.readLine();

        CSVParser parser = CSVFormat.DEFAULT
                .withFirstRecordAsHeader()
                .withTrim()
                .parse(reader);
        for (CSVRecord record : parser) {

            CropPriceHistory c = new CropPriceHistory();
            c.setState("Maharashtra");
            c.setDistrict(record.get("District"));
            c.setMarket(record.get("Market"));
            c.setCommodity(record.get("Commodity"));
            c.setVariety(record.get("Variety"));
            c.setMinPrice(parseDouble(record.get("Min Price")));
            c.setMaxPrice(parseDouble(record.get("Max Price")));
            c.setModalPrice(parseDouble(record.get("Modal Price")));

            // ✅ FIXED date parsing
            c.setArrivalDate(
                    LocalDate.parse(record.get("Arrival Date"), CSV_DATE_FORMAT)
            );

            c.setDataUpdatedAt(LocalDateTime.now());

            repo.save(c);
        }
    }

    // ✅ Prevent NumberFormatException
    private double parseDouble(String value) {
        try {
            if (value == null || value.trim().isEmpty()) {
                return 0.0;
            }
            // remove commas like 1,200.00
            String cleaned = value.replace(",", "").trim();
            return Double.parseDouble(cleaned);
        } catch (Exception e) {
            return 0.0;
        }
    }

}
