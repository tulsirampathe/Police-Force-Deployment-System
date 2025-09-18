package com.prms.prms.Service;

import java.util.List;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.prms.prms.Dto.TimetableDTO;
import com.prms.prms.Repository.TimetableRepo;

import ch.qos.logback.classic.Logger;

@Service
public class TableServiceImpl implements TableService {

    @Autowired
    TimetableRepo timetableRepo;

    private static final Logger logger = (Logger) LoggerFactory.getLogger(TableServiceImpl.class);


    @Override
    public String creatble(String tableName) {
        timetableRepo.createTableIfNotExists(tableName);
        return "Table in created";
    }

    @Override
    public String insertTimetable(String timetableJson, String tableName) {
        try {
            logger.info("Inserting timetable into table: {}", tableName);
            logger.info("Timetable JSON: {}", timetableJson);
    
            timetableRepo.insertTimetable(timetableJson, tableName);
            
            logger.info("Timetable inserted successfully");
            return "Timetable inserted successfully";
        } catch (Exception e) {
            logger.error("Error inserting timetable into table {}: {}", tableName, e.getMessage());
            throw new RuntimeException("Error inserting timetable into table " + tableName, e);
        }
    }
    

    @Override
    public List<TimetableDTO> getTimetable(String tableName) {
        return timetableRepo.getAllTimetables(tableName); }

    @Override
    public String deleteTimetable(String tableName) {
        timetableRepo.deleteAllData(tableName);
        return "Time table is delete";
    }

}
