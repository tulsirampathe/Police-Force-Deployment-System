package com.prms.prms.Model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TimeTable {
    private Long id;
    private String dayOfWeek;
    private String officerWorking;
}
