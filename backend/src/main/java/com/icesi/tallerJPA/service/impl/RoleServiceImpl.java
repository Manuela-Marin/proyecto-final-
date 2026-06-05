package com.icesi.tallerJPA.service.impl;

import com.icesi.tallerJPA.entity.Permission;
import com.icesi.tallerJPA.entity.Role;
import com.icesi.tallerJPA.exception.ResourceNotFoundException;
import com.icesi.tallerJPA.exception.RoleWithoutPermissionException;
import com.icesi.tallerJPA.repository.PermissionRepository;
import com.icesi.tallerJPA.repository.RoleRepository;
import com.icesi.tallerJPA.service.RoleService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
public class RoleServiceImpl implements RoleService {

    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;

    public RoleServiceImpl(RoleRepository roleRepository, PermissionRepository permissionRepository) {
        this.roleRepository = roleRepository;
        this.permissionRepository = permissionRepository;
    }

    @Override
    public List<Role> findAll() {
        return roleRepository.findAll();
    }

    @Override
    public Optional<Role> findById(Integer id) {
        return roleRepository.findById(id);
    }

    @Override
    @Transactional
    public Role save(Role role) {
        if (role.getPermissions() == null || role.getPermissions().isEmpty()) {
            throw new RoleWithoutPermissionException("Role must have at least one permission");
        }

        Set<Permission> managedPermissions = new HashSet<>();
        for (Permission permission : role.getPermissions()) {
            Permission existingPermission = permissionRepository.findById(permission.getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Permission not found with id: " + permission.getId()));
            managedPermissions.add(existingPermission);
        }
        role.setPermissions(managedPermissions);

        return roleRepository.save(role);
    }

    @Override
    @Transactional
    public Role update(Integer id, Role roleDetails) {
        Role role = roleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found with id: " + id));

        role.setName(roleDetails.getName());

        if (roleDetails.getPermissions() != null) {
            if (roleDetails.getPermissions().isEmpty()) {
                throw new RoleWithoutPermissionException("Role must have at least one permission");
            }
            Set<Permission> managedPermissions = new HashSet<>();
            for (Permission permission : roleDetails.getPermissions()) {
                Permission existingPermission = permissionRepository.findById(permission.getId())
                        .orElseThrow(() -> new ResourceNotFoundException("Permission not found with id: " + permission.getId()));
                managedPermissions.add(existingPermission);
            }
            role.setPermissions(managedPermissions);
        }

        return roleRepository.save(role);
    }

    @Override
    @Transactional
    public void delete(Integer id) {
        if (!roleRepository.existsById(id)) {
            throw new ResourceNotFoundException("Role not found with id: " + id);
        }
        roleRepository.deleteById(id);
    }

    @Override
    public Optional<Role> findByName(String name) {
        return roleRepository.findByName(name);
    }
}