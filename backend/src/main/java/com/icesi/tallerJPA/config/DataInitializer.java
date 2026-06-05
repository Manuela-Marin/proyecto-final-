package com.icesi.tallerJPA.config;

import com.icesi.tallerJPA.entity.Permission;
import com.icesi.tallerJPA.entity.Role;
import com.icesi.tallerJPA.entity.User;
import com.icesi.tallerJPA.repository.PermissionRepository;
import com.icesi.tallerJPA.repository.RoleRepository;
import com.icesi.tallerJPA.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(RoleRepository roleRepository,
                           PermissionRepository permissionRepository,
                           UserRepository userRepository,
                           PasswordEncoder passwordEncoder) {
        this.roleRepository = roleRepository;
        this.permissionRepository = permissionRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {

        // --- Permisos ---
        Permission read   = getOrCreatePermission("READ",   "Puede leer recursos");
        Permission write  = getOrCreatePermission("WRITE",  "Puede escribir recursos");
        Permission delete = getOrCreatePermission("DELETE", "Puede eliminar recursos");

        // --- Roles con permisos ---
        Role adminRole = getOrCreateRole("ADMIN", Set.of(read, write, delete));
        Role userRole  = getOrCreateRole("USER",  Set.of(read));
        Role coachRole = getOrCreateRole("COACH", Set.of(read, write));

        // --- Usuario ADMIN de prueba ---
        if (userRepository.findByEmail("admin@icesi.edu.co").isEmpty()) {
            User admin = new User();
            admin.setName("Administrador");
            admin.setEmail("admin@icesi.edu.co");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRoles(new HashSet<>(Set.of(adminRole)));
            userRepository.save(admin);
            System.out.println(">>> Usuario ADMIN creado: admin@icesi.edu.co / admin123");
        }

        // --- Usuario normal de prueba ---
        if (userRepository.findByEmail("user@icesi.edu.co").isEmpty()) {
            User user = new User();
            user.setName("Estudiante Demo");
            user.setEmail("user@icesi.edu.co");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRoles(new HashSet<>(Set.of(userRole)));
            userRepository.save(user);
            System.out.println(">>> Usuario USER creado: user@icesi.edu.co / user123");
        }

        // --- Coach de prueba ---
        if (userRepository.findByEmail("coach@icesi.edu.co").isEmpty()) {
            User coach = new User();
            coach.setName("Entrenador Demo");
            coach.setEmail("coach@icesi.edu.co");
            coach.setPassword(passwordEncoder.encode("coach123"));
            coach.setRoles(new HashSet<>(Set.of(coachRole)));
            userRepository.save(coach);
            System.out.println(">>> Usuario COACH creado: coach@icesi.edu.co / coach123");
        }
    }

    private Permission getOrCreatePermission(String name, String description) {
        return permissionRepository.findByName(name)
            .orElseGet(() -> permissionRepository.save(new Permission(name, description)));
    }

    private Role getOrCreateRole(String name, Set<Permission> permissions) {
        return roleRepository.findByName(name)
            .orElseGet(() -> {
                Role role = new Role(name);
                role.setPermissions(new HashSet<>(permissions));
                return roleRepository.save(role);
            });
    }
}
