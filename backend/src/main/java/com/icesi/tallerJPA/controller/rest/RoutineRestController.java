package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.RoutineDTO;
import com.icesi.tallerJPA.api.mappers.RoutineMapper;
import com.icesi.tallerJPA.service.RoutineService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/rutinas")
public class RoutineRestController {

    private final RoutineService routineService;
    private final RoutineMapper routineMapper;

    public RoutineRestController(RoutineService routineService, RoutineMapper routineMapper) {
        this.routineService = routineService;
        this.routineMapper = routineMapper;
    }

    @GetMapping
    public List<RoutineDTO> getAll() {
        return routineService.findAll().stream()
                .map(routineMapper::toDTO)
                .collect(Collectors.toList());
    }
}
