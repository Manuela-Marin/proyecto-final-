package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.PermissionCreateDTO;
import com.icesi.tallerJPA.api.dto.PermissionDTO;
import com.icesi.tallerJPA.api.mappers.PermissionMapper;
import com.icesi.tallerJPA.entity.Permission;
import com.icesi.tallerJPA.repository.PermissionRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/permissions")
public class PermissionRestController {
    private final PermissionRepository permissionRepository;
    private final PermissionMapper permissionMapper;

    public PermissionRestController(PermissionRepository permissionRepository, PermissionMapper permissionMapper) {
        this.permissionRepository = permissionRepository;
        this.permissionMapper = permissionMapper;
    }

    @GetMapping
    public List<PermissionDTO> getAll() {
        return permissionRepository.findAll().stream()
                .map(permissionMapper::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PermissionDTO> getById(@PathVariable Integer id) {
        return permissionRepository.findById(id)
                .map(permissionMapper::toDTO)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<PermissionDTO> create(@RequestBody PermissionCreateDTO dto) {
        Permission permission = permissionMapper.toEntity(dto);
        return ResponseEntity.ok(permissionMapper.toDTO(permissionRepository.save(permission)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PermissionDTO> update(@PathVariable Integer id, @RequestBody PermissionCreateDTO dto) {
        Permission permission = permissionRepository.findById(id).orElseThrow(() -> new RuntimeException("Permission not found"));
        permissionMapper.updateEntityFromDTO(dto, permission);
        return ResponseEntity.ok(permissionMapper.toDTO(permissionRepository.save(permission)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        if (!permissionRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        permissionRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
