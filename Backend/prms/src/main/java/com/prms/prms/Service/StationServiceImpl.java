package com.prms.prms.Service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.prms.prms.Entity.StationEntity;
import com.prms.prms.Model.Station;
import com.prms.prms.Repository.StatioinRepo;

@Service
public class StationServiceImpl implements StationService{

    @Autowired
    StatioinRepo statioinRepo;

    @Override
    public List<Station> getStations() {
        List<StationEntity> stationList = statioinRepo.findAll();
        List<Station> stations = new ArrayList<>();

        for (StationEntity stationEntity : stationList) {
            Station station = new Station();

            BeanUtils.copyProperties(stationEntity, station);
            stations.add(station);
        }
        return stations;
    }

    @Override
    public Station getStation(Long station_id) {
        StationEntity stationEntity = statioinRepo.findById(station_id).get();
        Station station = new Station();

        BeanUtils.copyProperties(stationEntity, station);

        return station;
    }


    @Override
    public String saveStation(Station station) {
        StationEntity stationEntity = new StationEntity();
        BeanUtils.copyProperties(station, stationEntity);

        statioinRepo.save(stationEntity);

        return "Statioin save Succefully";
    }

    @Override
    public boolean deleteStation(Long station_id) {
        StationEntity stationEntity = statioinRepo.findById(station_id).get();
        statioinRepo.delete(stationEntity);

        return true;
    }

    @Override
    public String update(Long station_id, Station station) {
        StationEntity stationEntity = statioinRepo.findById(station_id).get();

        stationEntity.setStation_name(station.getStation_name());
        stationEntity.setStation_place(station.getStation_place());
        stationEntity.setStation_head(station.getStation_head());
        stationEntity.setOfficer_req(station.getOfficer_req());
        stationEntity.setPassword(station.getPassword());

        statioinRepo.save(stationEntity);

        return "Station Details Upadate";
    }


    
}
