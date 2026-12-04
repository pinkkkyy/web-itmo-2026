package ru.itmo.wp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import ru.itmo.wp.form.CommentForm;
import ru.itmo.wp.security.Guest;
import ru.itmo.wp.service.PostService;
import javax.servlet.http.HttpSession;
import javax.validation.Valid;

@Controller
public class PostPage extends Page {
    private final PostService postService;

    public PostPage(PostService postService) {
        this.postService = postService;
    }

    @Guest
    @GetMapping("/post/{id}")
    public String show(@PathVariable long id, Model model) {
        model.addAttribute("post", postService.findById(id));
        model.addAttribute("commentForm", new CommentForm());
        return "PostPage";
    }

    @PostMapping("/post/{id}")
    public String comment(@PathVariable long id, @Valid @ModelAttribute("commentForm") CommentForm form,
                          BindingResult result, HttpSession session, Model model) {
        if (result.hasErrors()) {
            model.addAttribute("post", postService.findById(id));
            return "PostPage";
        }
        postService.addComment(id, getUser(session), form.getText());
        return "redirect:/post/" + id;
    }
}
