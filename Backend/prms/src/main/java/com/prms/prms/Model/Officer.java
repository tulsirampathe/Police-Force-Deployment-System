package com.prms.prms.Model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Officer {
    private Long officer_id;
    private String officer_name;
    private String Officer_email;
    private String officer_phoneNo;
    private String officer_skill;
    private String Station_name;
}
