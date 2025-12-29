package com.example.KisanSathi.controller;

import com.example.KisanSathi.service.CsvIngestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/admin")
public class DataIngestionController {

    @Autowired
    private CsvIngestionService csvIngestionService;

    @GetMapping("/import-latest")
    public String importLatest() throws Exception {
        csvIngestionService.importAllCsvFromFolder("data/");
        return "All CSV files imported successfully";
    }
}
