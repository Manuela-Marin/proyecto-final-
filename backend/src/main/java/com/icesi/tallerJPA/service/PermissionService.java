package com.icesi.tallerJPA.service;

import com.icesi.tallerJPA.entity.Permission;

import java.util.List;
import java.util.Optional;

public interface PermissionService {
    List<Permission> findAll();
    Optional<Permission> findById(Integer id);
    Permission save(Permission permission);
    Permission update(Integer id, Permission permission);
    void delete(Integer id);
    Optional<Permission> findByName(String name);
}