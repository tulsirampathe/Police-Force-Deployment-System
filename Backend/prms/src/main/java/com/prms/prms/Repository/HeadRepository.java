package com.prms.prms.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.prms.prms.Entity.HeadEntity1;

@Repository
public interface HeadRepository extends JpaRepository<HeadEntity1, Long>{
    
}
