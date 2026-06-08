package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.EventDTO;
import com.icesi.tallerJPA.api.mappers.EventMapper;
import com.icesi.tallerJPA.service.EventService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/eventos")
public class EventRestController {

    private final EventService eventService;
    private final EventMapper eventMapper;

    public EventRestController(EventService eventService, EventMapper eventMapper) {
        this.eventService = eventService;
        this.eventMapper = eventMapper;
    }

    @GetMapping
    public List<EventDTO> getAll() {
        return eventService.findAll().stream()
                .map(eventMapper::toDTO)
                .collect(Collectors.toList());
    }
}
