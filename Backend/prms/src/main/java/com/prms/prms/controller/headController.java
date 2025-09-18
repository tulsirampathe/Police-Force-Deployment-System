package com.prms.prms.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.prms.prms.Model.Head;
import com.prms.prms.Service.Headservice1;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;



@RestController
@RequestMapping("/head")
@CrossOrigin
public class headController {
    @Autowired
    private Headservice1 headservice1;

    @GetMapping("/get/{headID}")
    public Head getHead(@PathVariable Long headID) {
        return headservice1.getHeadID(headID);
    }

    @PostMapping("/save")
    public String saveHead(@RequestBody Head head) {
        
        return headservice1.saveHead(head);
    }
    
    
}
