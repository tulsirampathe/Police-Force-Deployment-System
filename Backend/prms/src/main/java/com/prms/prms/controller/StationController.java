package com.prms.prms.controller;

import java.util.List;

import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.prms.prms.Dto.TimetableDTO;
import com.prms.prms.Model.Station;
import com.prms.prms.Service.StationService;
import com.prms.prms.Service.TableService;

import ch.qos.logback.classic.Logger;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/station")
@CrossOrigin
public class StationController {

    @Autowired
    StationService stationService;

    @GetMapping("/getStation")
    public List<Station> getStations() {
        return stationService.getStations();
    }

    @GetMapping("/getStation/{id}")
    public Station getStation(@PathVariable Long id) {
        return stationService.getStation(id);
    }

    @PostMapping("/saveStation")
    public String saveStation(@RequestBody Station station) {

        return stationService.saveStation(station);
    }

    @PutMapping("/editStation/{id}")
    public String editStation(@PathVariable Long id, @RequestBody Station station) {
        return stationService.update(id, station);
    }

    @DeleteMapping("/deleteStation/{id}")
    public String deleteStation(@PathVariable Long id) {
        if (stationService.deleteStation(id)) {
            return "Station Delete Successfully";
        }
        return "Station Not Found";
    }

    @Autowired
    private TableService tableService;

    private static final Logger logger = (Logger) LoggerFactory.getLogger(TableService.class);

    @PostMapping("/createTimetable")
    public String createTimetable(@RequestParam String tableName) {

        return tableService.creatble(tableName);
    }

    @PostMapping("/insertTimetable")
    public String insertTimetable(@RequestBody String timetableJson, @RequestParam String tableName) {
        tableService.insertTimetable(timetableJson, tableName);
        return "Timetable inserted successfully";
    }

    

    @GetMapping("/getTimetable")
    public List<TimetableDTO> getAllTimetables(@RequestParam String tableName) {
        return tableService.getTimetable(tableName);
    }

    @PostMapping("/clearTimeTable")
    public String deleteAllTimeTable(@RequestParam String tableName) {
        return tableService.deleteTimetable(tableName);
    }

}
