package com.prms.prms.Service;

import java.util.List;

import com.prms.prms.Model.Officer;

public interface OfficerService {

    List<Officer> getOfficers();

    List<Officer> getOfficer(String name);
    
    String saveOfficer(Officer officer);

    String update(Long officer_id ,Officer officer);

    String setStation(Long officer_id ,Officer officer);

    boolean deleteOfficer(Long officer_id);
} 
