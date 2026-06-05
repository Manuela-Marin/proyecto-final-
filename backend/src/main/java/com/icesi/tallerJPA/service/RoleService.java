package com.icesi.tallerJPA.service;

import com.icesi.tallerJPA.entity.Role;

import java.util.List;
import java.util.Optional;

public interface RoleService {
    List<Role> findAll();
    Optional<Role> findById(Integer id);
    Role save(Role role);
    Role update(Integer id, Role role);
    void delete(Integer id);
    Optional<Role> findByName(String name);
}