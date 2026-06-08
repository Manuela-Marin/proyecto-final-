package com.icesi.tallerJPA.service.impl;

import com.icesi.tallerJPA.entity.Routine;
import com.icesi.tallerJPA.repository.RoutineRepository;
import com.icesi.tallerJPA.service.RoutineService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoutineServiceImpl implements RoutineService {

    private final RoutineRepository routineRepository;

    public RoutineServiceImpl(RoutineRepository routineRepository) {
        this.routineRepository = routineRepository;
    }

    @Override
    public List<Routine> findAll() {
        return routineRepository.findAll();
    }
}
