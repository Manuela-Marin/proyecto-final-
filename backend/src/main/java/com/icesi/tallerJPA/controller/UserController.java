package com.icesi.tallerJPA.controller;

import com.icesi.tallerJPA.entity.Role;
import com.icesi.tallerJPA.entity.User;
import com.icesi.tallerJPA.service.RoleService;
import com.icesi.tallerJPA.service.UserService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@Controller
@RequestMapping("/admin/users")
public class UserController {

    private final UserService userService;
    private final RoleService roleService;
    private final PasswordEncoder passwordEncoder;

    public UserController(UserService userService, RoleService roleService,
                          PasswordEncoder passwordEncoder) {
        this.userService = userService;
        this.roleService = roleService;
        this.passwordEncoder = passwordEncoder;
    }

    // Listar todos los usuarios
    @GetMapping
    public String listUsers(Model model) {
        model.addAttribute("users", userService.findAll());
        return "user/list";
    }

    // Formulario crear nuevo usuario
    @GetMapping("/new")
    public String newUserForm(Model model) {
        model.addAttribute("user", new User());
        model.addAttribute("roles", roleService.findAll());
        return "user/form";
    }

    // Guardar usuario nuevo
    @PostMapping("/save")
    public String saveUser(@ModelAttribute User user,
                           @RequestParam(required = false) List<Integer> roleIds) {
        if (roleIds != null && !roleIds.isEmpty()) {
            Set<Role> roles = new HashSet<>();
            for (Integer roleId : roleIds) {
                roleService.findById(roleId).ifPresent(roles::add);
            }
            user.setRoles(roles);
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userService.save(user);
        return "redirect:/admin/users";
    }

    // Formulario editar usuario
    @GetMapping("/edit/{id}")
    public String editUserForm(@PathVariable Integer id, Model model) {
        Optional<User> user = userService.findById(id);
        if (user.isEmpty()) return "redirect:/admin/users";
        model.addAttribute("user", user.get());
        model.addAttribute("roles", roleService.findAll());
        return "user/form";
    }

    // Actualizar usuario
    @PostMapping("/update/{id}")
    public String updateUser(@PathVariable Integer id,
                             @ModelAttribute User user,
                             @RequestParam(required = false) List<Integer> roleIds) {
        Optional<User> existing = userService.findById(id);
        if (existing.isEmpty()) return "redirect:/admin/users";

        User u = existing.get();
        u.setName(user.getName());
        u.setEmail(user.getEmail());
        if (user.getPassword() != null && !user.getPassword().isBlank()) {
            u.setPassword(passwordEncoder.encode(user.getPassword()));
        }
        if (roleIds != null && !roleIds.isEmpty()) {
            Set<Role> roles = new HashSet<>();
            for (Integer roleId : roleIds) {
                roleService.findById(roleId).ifPresent(roles::add);
            }
            u.setRoles(roles);
        }
        userService.save(u);
        return "redirect:/admin/users";
    }

    // Eliminar usuario
    @GetMapping("/delete/{id}")
    public String deleteUser(@PathVariable Integer id) {
        userService.delete(id);
        return "redirect:/admin/users";
    }
}
