package com.icesi.tallerJPA.service.impl;

import com.icesi.tallerJPA.entity.Role;
import com.icesi.tallerJPA.entity.User;
import com.icesi.tallerJPA.exception.ResourceNotFoundException;
import com.icesi.tallerJPA.exception.UserWithoutRoleException;
import com.icesi.tallerJPA.repository.RoleRepository;
import com.icesi.tallerJPA.repository.UserRepository;
import com.icesi.tallerJPA.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository, RoleRepository roleRepository) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
    }

    @Override
    public List<User> findAll() {
        return userRepository.findAll();
    }

    @Override
    public Optional<User> findById(Integer id) {
        return userRepository.findById(id);
    }

    @Override
    @Transactional
    public User save(User user) {
        if (user.getRoles() == null || user.getRoles().isEmpty()) {
            throw new UserWithoutRoleException("El usuario debe tener al menos un rol");
        }
        Set<Role> managedRoles = new HashSet<>();
        for (Role role : user.getRoles()) {
            if (role.getId() == null) {
                throw new ResourceNotFoundException("Rol inválido (sin ID)");
            }
            Role managed = roleRepository.findById(role.getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Rol no encontrado: " + role.getId()));
            managedRoles.add(managed);
        }
        user.setRoles(managedRoles);
        return userRepository.save(user);
    }


    @Override
    public User register(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        Role role = roleRepository.findByName("USER").get();
        if (role == null) {
            throw new RuntimeException("Default role USER not found");
        }

        user.setRoles(Set.of(role));
        return userRepository.save(user);
    }

    @Override
    @Transactional
    public User update(Integer id, User userDetails) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con id: " + id));

        user.setName(userDetails.getName());
        user.setEmail(userDetails.getEmail());
        user.setPassword(userDetails.getPassword());

        if (userDetails.getRoles() != null) {
            if (userDetails.getRoles().isEmpty()) {
                throw new UserWithoutRoleException("El usuario debe tener al menos un rol");
            }
            Set<Role> managedRoles = new HashSet<>();
            for (Role role : userDetails.getRoles()) {
                Role managed = roleRepository.findById(role.getId())
                        .orElseThrow(() -> new ResourceNotFoundException("Rol no encontrado: " + role.getId()));
                managedRoles.add(managed);
            }
            user.setRoles(managedRoles);
        }
        return userRepository.save(user);
    }

    @Override
    @Transactional
    public void delete(Integer id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("Usuario no encontrado con id: " + id);
        }
        userRepository.deleteById(id);
    }

    @Override
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }


}
