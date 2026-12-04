package ru.itmo.wp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import ru.itmo.wp.service.NoticeService;

import javax.validation.Valid;
import javax.validation.constraints.NotBlan

@Controller
public class NoticePage extends Page {
    private final NoticeService noticeService;

    public NoticePage(NoticeService noticeService) {
        this.noticeService = noticeService;
    }

    @GetMapping("/addNotice")
    public String show(Model model) {
        model.addAttribute("noticeForm", new NoticeForm());
        return "NoticePage";
    }

    @PostMapping("/addNotice")
    public String add(@Valid @ModelAttribute("noticeForm") NoticeForm form, BindingResult result) {
        if (result.hasErrors()) {
            return "NoticePage";
        }
        noticeService.add(form.getContent());
        return "redirect:/";
    }

    public static class NoticeForm {
        @NotBlank
        private String content;

        public String getContent() {
            return content;
        }

        public void setContent(String content) {
            this.content = content;
        }
    }
}
