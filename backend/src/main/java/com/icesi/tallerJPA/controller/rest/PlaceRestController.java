package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.PlaceDTO;
import com.icesi.tallerJPA.entity.Place;
import com.icesi.tallerJPA.repository.PlaceRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/lugares")
public class PlaceRestController {

    private final PlaceRepository placeRepository;

    public PlaceRestController(PlaceRepository placeRepository) {
        this.placeRepository = placeRepository;
    }

    @GetMapping
    public List<PlaceDTO> getAll(@RequestParam(required = false) String type) {
        List<Place> places = (type != null && !type.isBlank())
                ? placeRepository.findByType(type)
                : placeRepository.findAll();

        return places.stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PlaceDTO> getById(@PathVariable Long id) {
        return placeRepository.findById(id)
                .map(place -> ResponseEntity.ok(toDTO(place)))
                .orElse(ResponseEntity.notFound().build());
    }

    private PlaceDTO toDTO(Place place) {
        PlaceDTO dto = new PlaceDTO();
        dto.setId(place.getId());
        dto.setName(place.getName());
        dto.setType(place.getType());
        dto.setAddress(place.getAddress());
        dto.setCapacity(place.getCapacity());
        return dto;
    }
}
