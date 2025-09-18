package com.prms.prms.Service;

import com.prms.prms.Model.Head;

public interface Headservice1 {
    Head getHeadID(Long headID);
    String saveHead(Head head);
}
