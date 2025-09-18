package com.prms.prms.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name="officerTable")
public class OfficerEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long officer_id;

    private String officer_name;
    private String Officer_email;
    private String officer_phoneNo;
    private String officer_skill;
    private String station_name;
}
