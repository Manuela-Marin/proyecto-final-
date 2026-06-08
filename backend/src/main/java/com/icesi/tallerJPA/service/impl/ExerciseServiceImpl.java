package com.icesi.tallerJPA.service.impl;

import com.icesi.tallerJPA.entity.Exercise;
import com.icesi.tallerJPA.repository.ExerciseRepository;
import com.icesi.tallerJPA.service.ExerciseService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExerciseServiceImpl implements ExerciseService {

    private final ExerciseRepository exerciseRepository;

    public ExerciseServiceImpl(ExerciseRepository exerciseRepository) {
        this.exerciseRepository = exerciseRepository;
    }

    @Override
    public List<Exercise> findAll() {
        return exerciseRepository.findAll();
    }
}
