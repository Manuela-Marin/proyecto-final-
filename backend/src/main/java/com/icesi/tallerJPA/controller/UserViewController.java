package com.icesi.tallerJPA.controller;

import com.icesi.tallerJPA.entity.Role;
import com.icesi.tallerJPA.entity.User;
import com.icesi.tallerJPA.service.RoleService;
import com.icesi.tallerJPA.service.UserService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Controller
@RequestMapping("/users")
public class UserViewController {
    private UserService userService;
    private RoleService roleService;

    public UserViewController(UserService userService, RoleService roleService) {
        this.userService = userService;
        this.roleService = roleService;
    }

    @GetMapping
    public String list(Model model) {
        model.addAttribute("users", userService.findAll());
        return "users/list";
    }

    @GetMapping("/assign/{id}")
    public String assignRoleFs(@PathVariable Integer id, Model model) {
        User user = userService.findById(id).orElseThrow();
        model.addAttribute("user", user);
        model.addAttribute("roles", roleService.findAll());
        return "users/assign-roles";
    }

    @PostMapping("/assign")
    public String saveRoles(@RequestParam Integer userId, @RequestParam List<Integer> roles) {
        User user = userService.findById(userId).orElseThrow();
        Set<Role> roleSet = new HashSet<>();
        for (Integer roleId : roles) {
            roleSet.add(roleService.findById(roleId).orElseThrow());
        }
        user.setRoles(roleSet);
        userService.save(user);
        return "redirect:/users";
    }
}
