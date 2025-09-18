package com.prms.prms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.prms.prms.Model.Officer;
import com.prms.prms.Service.OfficerService;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;




@RestController
@RequestMapping("/officer")
@CrossOrigin
public class OfficerController {

    @Autowired
    private OfficerService officerService;

    @GetMapping("/getOfficer")
    public List<Officer> getOfficers() {
        return officerService.getOfficers();
    }
    @GetMapping("/getOfficer/{name}")
    public List<Officer>  getOfficer(@PathVariable String name) {
        return officerService.getOfficer(name);
    }
    
    @PostMapping("/saveOfficer")
    public String saveOfficer(@RequestBody Officer officer) {
       return officerService.saveOfficer(officer);
    }
    
    @PutMapping("/editOfficer/{id}")
    public String editOfficer(@PathVariable Long id, @RequestBody Officer officer) {
      return officerService.update(id, officer);
    }

    @PutMapping("/setStation/{id}")
    public String setStation(@PathVariable Long id, @RequestBody Officer officer) {
      return officerService.setStation(id, officer);
    }

    @DeleteMapping("/deleteOfficer/{id}")
    public String deleteOfficer(@PathVariable Long id)
    {
      if (officerService.deleteOfficer(id)) {
        return "Offcer Delete Successfully";
      }
      return "Officer Not Found";
    }
}
