package com.icesi.tallerJPA.service;

import com.icesi.tallerJPA.entity.Progress;

import java.util.List;

public interface ProgressService {
    List<Progress> findAll(Integer userId, Long routineId);
    Progress findById(Long id);
    Progress save(Progress progress);
    Progress update(Long id, Progress progress, Long routineId);
    void delete(Long id);
}
