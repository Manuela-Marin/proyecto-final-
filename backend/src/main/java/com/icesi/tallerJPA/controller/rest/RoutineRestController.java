package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.RoutineCreateDTO;
import com.icesi.tallerJPA.api.dto.RoutineDTO;
import com.icesi.tallerJPA.api.dto.WorkoutRoutineRequestDTO;
import com.icesi.tallerJPA.api.mappers.RoutineMapper;
import com.icesi.tallerJPA.entity.Exercise;
import com.icesi.tallerJPA.entity.Routine;
import com.icesi.tallerJPA.entity.WorkoutRoutine;
import com.icesi.tallerJPA.entity.keys.WorkoutRoutineId;
import com.icesi.tallerJPA.service.ExerciseService;
import com.icesi.tallerJPA.service.RoutineService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/rutinas")
public class RoutineRestController {

    private final RoutineService routineService;
    private final ExerciseService exerciseService;
    private final RoutineMapper routineMapper;

    public RoutineRestController(RoutineService routineService, ExerciseService exerciseService, RoutineMapper routineMapper) {
        this.routineService = routineService;
        this.exerciseService = exerciseService;
        this.routineMapper = routineMapper;
    }

    @GetMapping
    public List<RoutineDTO> getAll() {
        return routineService.findAll().stream()
                .map(routineMapper::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RoutineDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(routineMapper.toDTO(routineService.findById(id)));
    }

    // Endpoints de gestión de ejercicios (Sub-recursos)

    @PostMapping("/{id}/ejercicios")
    public ResponseEntity<RoutineDTO> addExercise(@PathVariable Long id, @Valid @RequestBody WorkoutRoutineRequestDTO dto) {
        routineService.addExercise(id, dto.getExerciseId(), dto.getRepetitions(), dto.getSets(), dto.getTimeGoal());
        return ResponseEntity.ok(routineMapper.toDTO(routineService.findById(id)));
    }

    @PutMapping("/{id}/ejercicios/{exerciseId}")
    public ResponseEntity<RoutineDTO> updateExerciseParams(
            @PathVariable Long id, 
            @PathVariable Long exerciseId, 
            @Valid @RequestBody WorkoutRoutineRequestDTO dto) {
        routineService.updateExerciseParams(id, exerciseId, dto.getRepetitions(), dto.getSets(), dto.getTimeGoal());
        return ResponseEntity.ok(routineMapper.toDTO(routineService.findById(id)));
    }

    @DeleteMapping("/{id}/ejercicios/{exerciseId}")
    public ResponseEntity<RoutineDTO> removeExercise(@PathVariable Long id, @PathVariable Long exerciseId) {
        routineService.removeExercise(id, exerciseId);
        return ResponseEntity.ok(routineMapper.toDTO(routineService.findById(id)));
    }

    @PostMapping
    public ResponseEntity<RoutineDTO> create(@Valid @RequestBody RoutineCreateDTO dto) {
        Routine routine = routineMapper.toEntity(dto);
        
        if (dto.getExercises() != null) {
            List<WorkoutRoutine> wrList = new ArrayList<>();
            for (var wrDto : dto.getExercises()) {
                Exercise exercise = exerciseService.findById(wrDto.getExercise().getId());
                WorkoutRoutine wr = new WorkoutRoutine();
                wr.setExercise(exercise);
                wr.setRepetitions(wrDto.getRepetitions());
                wr.setSets(wrDto.getSets());
                wr.setTimeGoal(wrDto.getTimeGoal());
                wr.setId(new WorkoutRoutineId(wrDto.getExercise().getId(), null));
                wrList.add(wr);
            }
            routine.setWorkoutRoutines(wrList);
        }

        Routine saved = routineService.save(routine);
        return ResponseEntity.ok(routineMapper.toDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<RoutineDTO> update(@PathVariable Long id, @Valid @RequestBody RoutineCreateDTO dto) {
        Routine details = routineMapper.toEntity(dto);
        Routine updated = routineService.update(id, details);
        return ResponseEntity.ok(routineMapper.toDTO(updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        routineService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
