package com.example.KisanSathi.repository;

import com.example.KisanSathi.entity.CropPriceHistory;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CropPriceRepository
        extends JpaRepository<CropPriceHistory, Long> {

    // ===============================
    // 1️⃣ Latest prices (last N days)
    // ===============================
	@Query("""
		    SELECT c FROM CropPriceHistory c
		    WHERE c.commodity = :commodity
		      AND (:market IS NULL OR c.market LIKE %:market%)
		      AND (:district IS NULL OR c.district = :district)
		    ORDER BY c.arrivalDate DESC
		""")
		List<CropPriceHistory> findLatestPrices(
		        @Param("commodity") String commodity,
		        @Param("market") String market,
		        @Param("district") String district,
		        Pageable pageable
		);


    // ===============================
    // 2️⃣ All records for a commodity
    // ===============================
    @Query("""
        SELECT c FROM CropPriceHistory c
        WHERE c.commodity = :commodity
    """)
    List<CropPriceHistory> findAllByCommodity(
            @Param("commodity") String commodity
    );

    // ===============================
    // ✅ 3️⃣ DISTINCT commodities (dropdown)
    // ===============================
    @Query("SELECT DISTINCT c.commodity FROM CropPriceHistory c")
    List<String> findDistinctCommodities();

    // ===============================
    // 4️⃣ Filter helpers
    // ===============================
    List<CropPriceHistory> findByCommodityAndMarket(
            String commodity,
            String market
    );

    List<CropPriceHistory> findByCommodityAndDistrict(
            String commodity,
            String district
    );
 // ===============================
 // 🔹 Dropdown helpers
 // ===============================
 @Query("SELECT DISTINCT c.district FROM CropPriceHistory c ORDER BY c.district")
 List<String> findDistinctDistricts();

 @Query("""
     SELECT DISTINCT c.market FROM CropPriceHistory c
     WHERE (:district IS NULL OR c.district = :district)
     ORDER BY c.market
 """)
 List<String> findDistinctMarkets(
         @Param("district") String district
 );

 @Query("""
     SELECT DISTINCT c.commodity FROM CropPriceHistory c
     WHERE (:district IS NULL OR c.district = :district)
       AND (:market IS NULL OR c.market = :market)
     ORDER BY c.commodity
 """)
 List<String> findDistinctCommoditiesFiltered(
         @Param("district") String district,
         @Param("market") String market
 );

}
