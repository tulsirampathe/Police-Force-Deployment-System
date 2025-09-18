package com.prms.prms.Model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Station {
    private Long station_id;
    private String station_name;
    private String station_place;
    private String station_head;
    private Long officer_req;
    private String password;
}
