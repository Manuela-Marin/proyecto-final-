package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.ProgressCreateDTO;
import com.icesi.tallerJPA.api.dto.ProgressDTO;
import com.icesi.tallerJPA.api.mappers.ProgressMapper;
import com.icesi.tallerJPA.entity.Progress;
import com.icesi.tallerJPA.entity.Routine;
import com.icesi.tallerJPA.service.ProgressService;
import com.icesi.tallerJPA.service.RoutineService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/progress")
public class ProgressRestController {

    private final ProgressService progressService;
    private final RoutineService routineService;
    private final ProgressMapper progressMapper;

    public ProgressRestController(ProgressService progressService, RoutineService routineService, ProgressMapper progressMapper) {
        this.progressService = progressService;
        this.routineService = routineService;
        this.progressMapper = progressMapper;
    }

    @GetMapping
    public List<ProgressDTO> getAll(
            @RequestParam(required = false) Integer userId,
            @RequestParam(required = false) Long routineId) {
        return progressService.findAll(userId, routineId).stream()
                .map(progressMapper::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProgressDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(progressMapper.toDTO(progressService.findById(id)));
    }

    @PostMapping
    public ResponseEntity<ProgressDTO> create(@Valid @RequestBody ProgressCreateDTO dto) {
        Progress progress = progressMapper.toEntity(dto);
        Routine routine = routineService.findById(dto.getRoutineId());
        progress.setRoutine(routine);
        
        Progress saved = progressService.save(progress);
        return ResponseEntity.ok(progressMapper.toDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProgressDTO> update(@PathVariable Long id, @Valid @RequestBody ProgressCreateDTO dto) {
        Progress details = progressMapper.toEntity(dto);
        Progress updated = progressService.update(id, details, dto.getRoutineId());
        return ResponseEntity.ok(progressMapper.toDTO(updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        progressService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
