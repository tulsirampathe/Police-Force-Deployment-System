package com.prms.prms.Service;

import java.util.List;

import com.prms.prms.Dto.TimetableDTO;

public interface TableService {
     String  creatble(String tableName);

     String insertTimetable(String timetableJson, String tableName);
     
     List<TimetableDTO> getTimetable(String tableName);

     String deleteTimetable(String tableName);
}
