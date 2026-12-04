package ru.itmo.wp;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import ru.itmo.wp.controller.UsersPage;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.service.NoticeService;
import ru.itmo.wp.service.UserService;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class UsersPageTest {
    private final UserService userService = mock(UserService.class);
    private MockMvc mvc;

    @BeforeEach
    void setUp() {
        UsersPage page = new UsersPage(userService);
        ReflectionTestUtils.setField(page, ru.itmo.wp.controller.Page.class, "userService", userService, null);
        ReflectionTestUtils.setField(page, "noticeService", mock(NoticeService.class));
        mvc = MockMvcBuilders.standaloneSetup(page).build();
    }

    @Test
    void profileUsesRequestedId() throws Exception {
        User profile = new User();
        when(userService.findById(42L)).thenReturn(profile);
        mvc.perform(get("/user/42"))
                .andExpect(status().isOk())
                .andExpect(view().name("UserPage"))
                .andExpect(model().attribute("profile", profile))
                .andExpect(model().attributeExists("notices"));
    }

    @Test
    void guestsCannotChangeStatus() throws Exception {
        mvc.perform(post("/users").param("id", "42").param("disabled", "true"))
                .andExpect(status().isForbidden());
        verify(userService, never()).setDisabled(42, true);
    }

    @Test
    void adminSetsExplicitStatus() throws Exception {
        User admin = new User();
        admin.setAdmin(true);
        when(userService.findById(1L)).thenReturn(admin);
        mvc.perform(post("/users").sessionAttr("userId", 1L)
                        .param("id", "42").param("disabled", "false"))
                .andExpect(redirectedUrl("/users"));
        verify(userService).setDisabled(42, false);
    }
}
