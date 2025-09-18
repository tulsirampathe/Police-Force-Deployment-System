package com.prms.prms.Repository;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.prms.prms.Dto.TimetableDTO;

import ch.qos.logback.classic.Logger;

@Repository
public class TimetableRepo {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private static final Logger logger = (Logger) LoggerFactory.getLogger(TimetableRepo.class);

    public void createTableIfNotExists(String tableName) {
        String sql = "CREATE TABLE IF NOT EXISTS " + tableName
                + " (dayOfWeek VARCHAR(255), officerWorking VARCHAR(500))";
        jdbcTemplate.execute(sql);
    }

    public String insertTimetable(String timetableJson, String tableName) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            JsonNode timetableNode = objectMapper.readTree(timetableJson);

            for (JsonNode dayNode : timetableNode) {
                String dayOfWeek = dayNode.fieldNames().next();
                String officerWorkingStr = dayNode.get(dayOfWeek).toString();
                String sql = "INSERT INTO " + tableName + " (dayOfWeek, officerWorking) VALUES (?, ?)";
                jdbcTemplate.update(sql, dayOfWeek, officerWorkingStr);
                // Log the SQL statement
                logger.info("Executed SQL: {}", sql);
            }

            return "Timetable inserted successfully";
        } catch (IOException e) {
            throw new RuntimeException("Error parsing JSON data", e);
        } catch (Exception e) {
            logger.error("Error inserting timetable into table {}: {}", tableName, e.getMessage());
            throw new RuntimeException("Failed to insert timetable into table " + tableName, e);
        }
    }


    public List<TimetableDTO> getAllTimetables(String tableName) {
        String sql = "SELECT * FROM `" + tableName + "`";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            TimetableDTO timetableDTO = new TimetableDTO();
            timetableDTO.setDayOfWeek(rs.getString("dayOfWeek"));
            String officerWorkingStr = rs.getString("officerWorking");
            List<Long> officerWorkingList = Arrays.asList(officerWorkingStr.split(",")).stream()
                    .map(Long::parseLong)
                    .collect(Collectors.toList());
            timetableDTO.setOfficerWorking(officerWorkingList);
            return timetableDTO;
        });
    }

    public void deleteAllData(String tableName) {
        String sql = "DELETE FROM " + tableName;
        jdbcTemplate.update(sql);
    }
    
} 
