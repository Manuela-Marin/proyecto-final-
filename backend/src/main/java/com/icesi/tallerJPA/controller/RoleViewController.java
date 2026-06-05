package com.icesi.tallerJPA.controller;

import com.icesi.tallerJPA.entity.Permission;
import com.icesi.tallerJPA.entity.Role;
import com.icesi.tallerJPA.service.PermissionService;
import com.icesi.tallerJPA.service.RoleService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Controller
@RequestMapping("/roles")
public class RoleViewController {
    private RoleService roleService;
    private PermissionService permissionService;

    public RoleViewController(RoleService roleService, PermissionService permissionService) {
        this.roleService = roleService;
        this.permissionService = permissionService;
    }

    @GetMapping
    public String list(Model model){
        model.addAttribute("roles", roleService.findAll());
        return "roles/list";
    }

    @GetMapping("/create")
    public String create(Model model){
        model.addAttribute("role", new Role());
        model.addAttribute("permissions", permissionService.findAll());
        return "roles/create";
    }

    @GetMapping("/edit/{id}")
    public String edit(@PathVariable Integer id, Model model) {
        Role role = roleService.findById(id).orElseThrow();
        model.addAttribute("role", role);
        model.addAttribute("permissions", permissionService.findAll());
        return "roles/edit";
    }

    @PostMapping("/update")
    public String update(@RequestParam Integer roleId, @RequestParam List<Integer> permissions) {
        Role role = roleService.findById(roleId).orElseThrow();
        Set<Permission> permissionSet = new HashSet<>();

        for (Integer id : permissions) {
            permissionSet.add(permissionService.findById(id).orElseThrow());
        }

        role.setPermissions(permissionSet);
        roleService.save(role);
        return "redirect:/roles";


    }

    @PostMapping("/save")
    public String save(@ModelAttribute Role role, @RequestParam List<Integer> permissions) {
        Set<Permission> permissionSet = new HashSet<>();

        for (Integer id : permissions) {
            permissionSet.add(permissionService.findById(id).orElseThrow());
        }

        role.setPermissions(permissionSet);
        roleService.save(role);
        return "redirect:/roles";

    }
}
