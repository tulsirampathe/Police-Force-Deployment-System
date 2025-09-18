package com.prms.prms.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import com.prms.prms.Entity.OfficerEntity;

@Repository
public interface OfficerRepo extends JpaRepository<OfficerEntity, Long> {
    @Query("SELECT o FROM OfficerEntity o WHERE o.station_name = :stationName")
    List<OfficerEntity> findByStationname(String stationName);
    // Add other query methods if needed
}
