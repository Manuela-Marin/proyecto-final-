package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.ExerciseDTO;
import com.icesi.tallerJPA.api.mappers.ExerciseMapper;
import com.icesi.tallerJPA.service.ExerciseService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/ejercicios")
public class ExerciseRestController {

    private final ExerciseService exerciseService;
    private final ExerciseMapper exerciseMapper;

    public ExerciseRestController(ExerciseService exerciseService, ExerciseMapper exerciseMapper) {
        this.exerciseService = exerciseService;
        this.exerciseMapper = exerciseMapper;
    }

    @GetMapping
    public List<ExerciseDTO> getAll() {
        return exerciseService.findAll().stream()
                .map(exerciseMapper::toDTO)
                .collect(Collectors.toList());
    }
}
