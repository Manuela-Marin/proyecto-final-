package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.RoleCreateDTO;
import com.icesi.tallerJPA.api.dto.RoleDTO;
import com.icesi.tallerJPA.api.mappers.RoleMapper;
import com.icesi.tallerJPA.entity.Permission;
import com.icesi.tallerJPA.entity.Role;
import com.icesi.tallerJPA.repository.PermissionRepository;
import com.icesi.tallerJPA.repository.RoleRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/roles")
public class RoleRestController {

    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;
    private final RoleMapper roleMapper;

    public RoleRestController(RoleRepository roleRepository, PermissionRepository permissionRepository, RoleMapper roleMapper) {
        this.roleRepository = roleRepository;
        this.permissionRepository = permissionRepository;
        this.roleMapper = roleMapper;
    }

    @GetMapping
    public List<RoleDTO> getAll() {
        return roleRepository.findAll().stream()
                .map(roleMapper::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RoleDTO> getById(@PathVariable Integer id) {
        return roleRepository.findById(id)
                .map(roleMapper::toDTO)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<RoleDTO> create(@RequestBody RoleCreateDTO dto) {
        Role role = roleMapper.toEntity(dto);
        Set<Permission> permissions = new HashSet<>();
        if (dto.getPermissionIds() != null) {
            permissions = dto.getPermissionIds().stream()
                    .map(permissionRepository::findById)
                    .filter(Optional::isPresent)
                    .map(Optional::get)
                    .collect(Collectors.toSet());
        }

        role.setPermissions(permissions);
        return ResponseEntity.ok(roleMapper.toDTO(roleRepository.save(role)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<RoleDTO> update(@PathVariable Integer id, @RequestBody RoleCreateDTO dto) {
        Role role = roleRepository.findById(id).orElseThrow(() -> new RuntimeException("Role not found"));
        roleMapper.updateEntityFromDTO(dto, role);
        if (dto.getPermissionIds() != null) {
            Set<Permission> permissions = dto.getPermissionIds().stream()
                    .map(permissionRepository::findById)
                    .filter(Optional::isPresent)
                    .map(Optional::get)
                    .collect(Collectors.toSet());
            role.setPermissions(permissions);
        }
        return ResponseEntity.ok(roleMapper.toDTO(roleRepository.save(role)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        if (!roleRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        roleRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
