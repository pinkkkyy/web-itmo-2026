package ru.itmo.wp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import ru.itmo.wp.domain.User;
import javax.servlet.http.HttpSession;
import ru.itmo.wp.service.UserService;

@Controller
public class UsersPage extends Page {
    private final UserService userService;

    public UsersPage(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/user/{id}")
    public String profile(@PathVariable long id, Model model) {
        model.addAttribute("profile", userService.findById(id));
        return "UserPage";
    }

    @PostMapping("/users")
    public String setDisabled(@RequestParam long id, @RequestParam boolean disabled, HttpSession session) {
        User actor = getUser(session);
        if (actor == null || !actor.isAdmin() || actor.isDisabled()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }
        userService.setDisabled(id, disabled);
        return "redirect:/users";
    }

    @GetMapping({"/users", "/users/all"})
    public String users(Model model) {
        model.addAttribute("users", userService.findAll());
        return "UsersPage";
    }
}
