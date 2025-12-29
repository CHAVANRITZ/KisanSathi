package com.example.KisanSathi.service;

import com.example.KisanSathi.entity.CropPriceHistory;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class AgmarknetService {

    public List<CropPriceHistory> fetchData(
            String district,
            LocalDate fromDate,
            LocalDate toDate) throws Exception {

        String url = "https://agmarknet.gov.in/SearchCmmMkt.aspx";

        // 🔹 STEP 1: GET request to extract ASP.NET hidden fields
        Document getDoc = Jsoup.connect(url)
                .userAgent("Mozilla/5.0")
                .timeout(20_000)
                .get();

        String viewState = getDoc.select("input[name=__VIEWSTATE]").val();
        String eventValidation = getDoc.select("input[name=__EVENTVALIDATION]").val();
        String viewStateGenerator = getDoc.select("input[name=__VIEWSTATEGENERATOR]").val();

        // 🔹 STEP 2: POST request with required hidden fields
        Document postDoc = Jsoup.connect(url)
                .userAgent("Mozilla/5.0")
                .timeout(20_000)
                .data("__VIEWSTATE", viewState)
                .data("__VIEWSTATEGENERATOR", viewStateGenerator)
                .data("__EVENTVALIDATION", eventValidation)
                .data("ctl00$cphBody$cboState", "Maharashtra")
                .data("ctl00$cphBody$cboDistrict", district)
                .data("ctl00$cphBody$cboMarket", "All")
                .data("ctl00$cphBody$cboCommodity", "Vegetables")
                .data("ctl00$cphBody$txtDate", fromDate.toString())
                .data("ctl00$cphBody$txtDateTo", toDate.toString())
                .post();

        return parseTable(postDoc, district);
    }

    private List<CropPriceHistory> parseTable(Document doc, String district) {

        List<CropPriceHistory> list = new ArrayList<>();

        Elements rows = doc.select("table#cphBody_GridPriceData tr");

        // Skip header row
        for (int i = 1; i < rows.size(); i++) {

            Elements cols = rows.get(i).select("td");
            if (cols.size() < 7) continue;

            CropPriceHistory c = new CropPriceHistory();
            c.setState("Maharashtra");
            c.setDistrict(district);
            c.setMarket(cols.get(0).text());
            c.setCommodity(cols.get(1).text());
            c.setVariety(cols.get(2).text());
            c.setMinPrice(parseDouble(cols.get(3).text()));
            c.setMaxPrice(parseDouble(cols.get(4).text()));
            c.setModalPrice(parseDouble(cols.get(5).text()));
            c.setArrivalDate(parseDate(cols.get(6).text()));

            list.add(c);
        }
        return list;
    }

    // 🔹 Handles NR / "-" / empty values safely
    private double parseDouble(String value) {
        try {
            return Double.parseDouble(value.trim());
        } catch (Exception e) {
            return 0.0;
        }
    }

    // 🔹 Agmarknet dates may not be ISO format
    private LocalDate parseDate(String value) {
        try {
            return LocalDate.parse(value.trim());
        } catch (Exception e) {
            return LocalDate.now();
        }
    }
}
