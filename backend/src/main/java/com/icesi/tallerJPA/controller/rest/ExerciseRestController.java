package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.ExerciseCreateDTO;
import com.icesi.tallerJPA.api.dto.ExerciseDTO;
import com.icesi.tallerJPA.api.mappers.ExerciseMapper;
import com.icesi.tallerJPA.entity.Exercise;
import com.icesi.tallerJPA.service.ExerciseService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/ejercicios")
public class ExerciseRestController {

    private final ExerciseService exerciseService;
    private final ExerciseMapper exerciseMapper;
    private final com.icesi.tallerJPA.repository.ExerciseTypeRepository exerciseTypeRepository;

    public ExerciseRestController(ExerciseService exerciseService, ExerciseMapper exerciseMapper, com.icesi.tallerJPA.repository.ExerciseTypeRepository exerciseTypeRepository) {
        this.exerciseService = exerciseService;
        this.exerciseMapper = exerciseMapper;
        this.exerciseTypeRepository = exerciseTypeRepository;
    }

    @GetMapping("/tipos")
    public List<com.icesi.tallerJPA.api.dto.ExerciseTypeDTO> getTypes() {
        return exerciseTypeRepository.findAll().stream()
                .map(exerciseMapper::toExerciseTypeDTO)
                .collect(Collectors.toList());
    }

    @GetMapping
    public List<ExerciseDTO> getAll() {
        return exerciseService.findAll().stream()
                .map(exerciseMapper::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ExerciseDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(exerciseMapper.toDTO(exerciseService.findById(id)));
    }

    @PostMapping
    public ResponseEntity<ExerciseDTO> create(@Valid @RequestBody ExerciseCreateDTO dto) {
        Exercise exercise = exerciseMapper.toEntity(dto);
        Exercise saved = exerciseService.save(exercise, dto.getExerciseTypeId());
        return ResponseEntity.ok(exerciseMapper.toDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ExerciseDTO> update(@PathVariable Long id, @Valid @RequestBody ExerciseCreateDTO dto) {
        Exercise exerciseDetails = exerciseMapper.toEntity(dto);
        Exercise updated = exerciseService.update(id, exerciseDetails, dto.getExerciseTypeId());
        return ResponseEntity.ok(exerciseMapper.toDTO(updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        exerciseService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
