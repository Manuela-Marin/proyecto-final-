package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.EventCreateDTO;
import com.icesi.tallerJPA.api.dto.EventDTO;
import com.icesi.tallerJPA.api.mappers.EventMapper;
import com.icesi.tallerJPA.entity.Event;
import com.icesi.tallerJPA.entity.Place;
import com.icesi.tallerJPA.repository.PlaceRepository;
import com.icesi.tallerJPA.service.EventService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/eventos")
public class EventRestController {

    private final EventService eventService;
    private final EventMapper eventMapper;
    private final PlaceRepository placeRepository;

    public EventRestController(EventService eventService, EventMapper eventMapper, PlaceRepository placeRepository) {
        this.eventService = eventService;
        this.eventMapper = eventMapper;
        this.placeRepository = placeRepository;
    }

    @GetMapping
    public List<EventDTO> getAll() {
        return eventService.findAll().stream()
                .map(eventMapper::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<EventDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(eventMapper.toDTO(eventService.findById(id)));
    }

    @PostMapping
    public ResponseEntity<EventDTO> create(@Valid @RequestBody EventCreateDTO dto) {
        Event event = eventMapper.toEntity(dto);
        if (dto.getPlaceId() != null) {
            Place place = placeRepository.findById(dto.getPlaceId()).orElse(null);
            event.setPlace(place);
        }
        Event saved = eventService.save(event);
        return ResponseEntity.ok(eventMapper.toDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<EventDTO> update(@PathVariable Long id, @Valid @RequestBody EventCreateDTO dto) {
        Event details = eventMapper.toEntity(dto);
        if (dto.getPlaceId() != null) {
            Place place = placeRepository.findById(dto.getPlaceId()).orElse(null);
            details.setPlace(place);
        }
        Event updated = eventService.update(id, details);
        return ResponseEntity.ok(eventMapper.toDTO(updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        eventService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
