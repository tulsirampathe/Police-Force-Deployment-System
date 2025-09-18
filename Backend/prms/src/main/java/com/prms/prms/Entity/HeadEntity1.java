package com.prms.prms.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name ="headTable")
public class HeadEntity1 {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long headID;

    private String headName;

    private String password;
}
