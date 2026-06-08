package com.icesi.tallerJPA.service;

import com.icesi.tallerJPA.entity.Progress;

import java.util.List;

public interface ProgressService {
    List<Progress> findAll(Integer userId);
}
