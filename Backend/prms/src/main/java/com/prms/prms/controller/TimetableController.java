// package com.prms.prms.controller;

// import org.springframework.web.bind.annotation.RestController;

// import com.prms.prms.Dto.TimetableDTO;
// import com.prms.prms.Service.TableService;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RequestParam;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.GetMapping;



// @RestController
// @RequestMapping("/timeTable")
// @CrossOrigin(origins = "http://127.0.0.1:5500") // or @CrossOrigin("*") for any origin
// public class TimetableController {

//     @Autowired
//     private TableService tableService;


//     @PostMapping("/createTimetable")
//     public String createTimetable(@RequestParam String tableName) {
        
//         return tableService.creatble(tableName);
//     }

//     @PostMapping("/insertTimetable")
//     public String insertTimetable(@RequestBody TimetableDTO timetableDTO, @RequestParam String tableName) {
//        return tableService.insertTimeTable(timetableDTO, tableName);
//     }
    
//     @GetMapping("/getTimetable")
//     public List<TimetableDTO> getAllTimetables(@RequestParam String tableName) {
//         return tableService.getTimetable(tableName);
//     }
    
//     @PostMapping("/clearTimeTable")
//     public String deleteAllTimeTable(@RequestParam String tableName){
//        return tableService.deleteTimetable(tableName);
//     }
// }
