package ru.itmo.wp.controller;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.exception.ValidationException;
import ru.itmo.wp.form.UserCredentials;
import ru.itmo.wp.service.JwtService;
import ru.itmo.wp.service.UserService;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api")
public class UserController {
    private final UserService userService;
    private final JwtService jwtService;

    public UserController(UserService userService, JwtService jwtService) {
        this.userService = userService;
        this.jwtService = jwtService;
    }

    @GetMapping("/users")
    public List<User> getUsers(@RequestHeader(value = "Authorization", required = false) String authorization) {
        jwtService.requireUser(authorization);
        return userService.findAll();
    }

    @PostMapping("/users")
    @ResponseStatus(HttpStatus.CREATED)
    public String register(@RequestBody @Valid UserCredentials credentials, BindingResult bindingResult) {
        if (!bindingResult.hasErrors() && !userService.isLoginVacant(credentials.getLogin())) {
            bindingResult.rejectValue("login", "login.taken", "This login is already taken");
        }
        if (bindingResult.hasErrors()) {
            throw new ValidationException(bindingResult);
        }

        try {
            return jwtService.create(userService.register(credentials));
        } catch (DataIntegrityViolationException exception) {
            if (userService.isLoginVacant(credentials.getLogin())) {
                throw exception;
            }
            bindingResult.rejectValue("login", "login.taken", "This login is already taken");
            throw new ValidationException(bindingResult);
        }
    }
}
