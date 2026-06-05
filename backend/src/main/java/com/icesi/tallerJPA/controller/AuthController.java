package com.icesi.tallerJPA.controller;

import com.icesi.tallerJPA.entity.User;
import com.icesi.tallerJPA.security.AppUser;
import com.icesi.tallerJPA.service.UserService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/login")
    public String login() {
        return "auth/login";
    }


    @GetMapping("/register")
    public String showRegisterForm(Model model) {
        model.addAttribute("user", new User());
        return "auth/register";
    }

    @PostMapping("/register")
    public String register(@ModelAttribute User user, Model model) {

        if (userService.findByEmail(user.getEmail()).isPresent()) {
            model.addAttribute("error", "El correo ya está registrado");
            return "auth/register";
        }
        userService.register(user);

        return "redirect:/auth/login?registered";
    }

    @GetMapping("/profile")
    public String profile(@AuthenticationPrincipal AppUser appUser, Model model) {
        model.addAttribute("user", appUser.getUser());
        return "auth/profile";
    }


    @GetMapping("/users")
    public String users() {
        return "auth/users";
    }


}