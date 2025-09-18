package com.prms.prms.Service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.prms.prms.Entity.OfficerEntity;
import com.prms.prms.Model.Officer;
import com.prms.prms.Repository.OfficerRepo;

@Service
public class OfficerServiceImpl implements OfficerService{

    @Autowired
    private OfficerRepo officerRepo;


    @Override
    public List<Officer> getOfficers() {
        List<OfficerEntity> officerList = officerRepo.findAll();
        List<Officer> officers = new ArrayList<>();

        for (OfficerEntity officerEntity : officerList) {
            Officer officer = new Officer();
            BeanUtils.copyProperties(officerEntity, officer);
            officers.add(officer);
        }
        return officers;
    }

    @Override
    public List<Officer>  getOfficer(String name) {
        List<OfficerEntity> officerList =  officerRepo.findByStationname(name);
        List<Officer> officers = new ArrayList<>();

        for (OfficerEntity officerEntity : officerList) {
            Officer officer = new Officer();
            BeanUtils.copyProperties(officerEntity, officer);
            officers.add(officer);
        }
        return officers;
    }

    @Override
    public String saveOfficer(Officer officer) {
       OfficerEntity officerEntity = new OfficerEntity();
       BeanUtils.copyProperties(officer, officerEntity);

       officerRepo.save(officerEntity);

       return "Saved Officer Seccessfully";
    }

    @Override
    public String update(Long officer_id, Officer officer) {
        OfficerEntity update = officerRepo.findById(officer_id).get();

        update.setOfficer_name(officer.getOfficer_name());
        update.setOfficer_email(officer.getOfficer_email());
        update.setOfficer_phoneNo(officer.getOfficer_phoneNo());
        update.setOfficer_skill(officer.getOfficer_skill());
        update.setStation_name(officer.getStation_name());

        officerRepo.save(update);

        return "Update Succefully";
    }

    @Override
    public String setStation(Long officer_id, Officer officer) {
        OfficerEntity setStation = officerRepo.findById(officer_id).get();

        setStation.setStation_name(officer.getStation_name());

        officerRepo.save(setStation);

        return "Station Update";
    }

    @Override
    public boolean deleteOfficer(Long officer_id) {
        OfficerEntity oEntity = officerRepo.findById(officer_id).get();
        officerRepo.delete(oEntity);
        return true;
    }


   
}
