package com.icesi.tallerJPA.service;

import com.icesi.tallerJPA.entity.Routine;

import java.util.List;

public interface RoutineService {
    List<Routine> findAll();
    Routine findById(Long id);
    Routine save(Routine routine);
    Routine update(Long id, Routine routine);
    void delete(Long id);
    
    // Gestión de ejercicios
    void addExercise(Long routineId, Long exerciseId, Integer repetitions, Integer sets, Integer timeGoal);
    void updateExerciseParams(Long routineId, Long exerciseId, Integer repetitions, Integer sets, Integer timeGoal);
    void removeExercise(Long routineId, Long exerciseId);
}
