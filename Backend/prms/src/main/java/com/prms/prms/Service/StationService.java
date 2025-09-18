package com.prms.prms.Service;

import java.util.List;

import com.prms.prms.Model.Station;

public interface StationService {
   
    List<Station> getStations();

    Station getStation(Long station_id);

    String saveStation(Station station);

    String update(Long station_id ,Station station);

    boolean deleteStation(Long station_id);
}
