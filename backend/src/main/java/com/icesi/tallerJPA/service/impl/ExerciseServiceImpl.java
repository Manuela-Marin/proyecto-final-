package com.icesi.tallerJPA.service.impl;

import com.icesi.tallerJPA.entity.Exercise;
import com.icesi.tallerJPA.entity.ExerciseType;
import com.icesi.tallerJPA.exception.ResourceNotFoundException;
import com.icesi.tallerJPA.repository.ExerciseRepository;
import com.icesi.tallerJPA.repository.ExerciseTypeRepository;
import com.icesi.tallerJPA.service.ExerciseService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ExerciseServiceImpl implements ExerciseService {

    private final ExerciseRepository exerciseRepository;
    private final ExerciseTypeRepository exerciseTypeRepository;

    public ExerciseServiceImpl(ExerciseRepository exerciseRepository, ExerciseTypeRepository exerciseTypeRepository) {
        this.exerciseRepository = exerciseRepository;
        this.exerciseTypeRepository = exerciseTypeRepository;
    }

    @Override
    public List<Exercise> findAll() {
        return exerciseRepository.findAll();
    }

    @Override
    public Exercise findById(Long id) {
        return exerciseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ejercicio no encontrado con id: " + id));
    }

    @Override
    @Transactional
    public Exercise save(Exercise exercise, Long exerciseTypeId) {
        ExerciseType type = exerciseTypeRepository.findById(exerciseTypeId)
                .orElseThrow(() -> new ResourceNotFoundException("Tipo de ejercicio no encontrado: " + exerciseTypeId));
        exercise.setExerciseType(type);
        return exerciseRepository.save(exercise);
    }

    @Override
    @Transactional
    public Exercise update(Long id, Exercise exerciseDetails, Long exerciseTypeId) {
        Exercise exercise = findById(id);
        
        exercise.setName(exerciseDetails.getName());
        exercise.setDescription(exerciseDetails.getDescription());
        exercise.setDuration(exerciseDetails.getDuration());
        exercise.setDifficultyLevel(exerciseDetails.getDifficultyLevel());
        exercise.setUrlVideo(exerciseDetails.getUrlVideo());

        if (exerciseTypeId != null) {
            ExerciseType type = exerciseTypeRepository.findById(exerciseTypeId)
                    .orElseThrow(() -> new ResourceNotFoundException("Tipo de ejercicio no encontrado: " + exerciseTypeId));
            exercise.setExerciseType(type);
        }

        return exerciseRepository.save(exercise);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Exercise exercise = findById(id);
        exerciseRepository.delete(exercise);
    }
}
