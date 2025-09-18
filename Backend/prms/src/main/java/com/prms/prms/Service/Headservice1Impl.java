package com.prms.prms.Service;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.prms.prms.Entity.HeadEntity1;
import com.prms.prms.Model.Head;
import com.prms.prms.Repository.HeadRepository;

@Service
public class Headservice1Impl implements Headservice1 {

    @Autowired
    private HeadRepository headRepository;

    @Override
    public Head getHeadID(Long headID) {
         HeadEntity1 headEntity1 = headRepository.findById(headID).get();
         Head head = new Head();

         BeanUtils.copyProperties(headEntity1, head);

         return head;
    }

    @Override
    public String saveHead(Head head) {
        HeadEntity1 headEntity1 = new HeadEntity1();
        BeanUtils.copyProperties(head, headEntity1);

        headRepository.save(headEntity1);
        return "Head Add Succesfully";
    }
    
}
