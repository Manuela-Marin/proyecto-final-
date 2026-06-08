package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.ProgressDTO;
import com.icesi.tallerJPA.api.mappers.ProgressMapper;
import com.icesi.tallerJPA.service.ProgressService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/progress")
public class ProgressRestController {

    private final ProgressService progressService;
    private final ProgressMapper progressMapper;

    public ProgressRestController(ProgressService progressService, ProgressMapper progressMapper) {
        this.progressService = progressService;
        this.progressMapper = progressMapper;
    }

    @GetMapping
    public List<ProgressDTO> getAll(@RequestParam(required = false) Integer userId) {
        return progressService.findAll(userId).stream()
                .map(progressMapper::toDTO)
                .collect(Collectors.toList());
    }
}
