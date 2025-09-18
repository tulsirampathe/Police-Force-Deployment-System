package com.prms.prms.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.prms.prms.Entity.StationEntity;

@Repository
public interface StatioinRepo extends JpaRepository<StationEntity, Long> {
    
}
