package com.prms.prms.Model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Head {
    private Long headID;

    private String headName;

    private String password;
}
