package com.icesi.tallerJPA.service;

import com.icesi.tallerJPA.entity.Exercise;

import java.util.List;

public interface ExerciseService {
    List<Exercise> findAll();
    Exercise findById(Long id);
    Exercise save(Exercise exercise, Long exerciseTypeId);
    Exercise update(Long id, Exercise exercise, Long exerciseTypeId);
    void delete(Long id);
}
