package ru.itmo.wp;

import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import ru.itmo.wp.domain.Comment;
import ru.itmo.wp.domain.Post;
import ru.itmo.wp.domain.Tag;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.form.PostForm;
import ru.itmo.wp.repository.CommentRepository;
import ru.itmo.wp.repository.PostRepository;
import ru.itmo.wp.repository.TagRepository;
import ru.itmo.wp.service.PostService;

import javax.validation.Validation;
import javax.validation.ValidatorFactory;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class PostServiceTest {
    private final PostRepository posts = mock(PostRepository.class);
    private final CommentRepository comments = mock(CommentRepository.class);
    private final TagRepository tags = mock(TagRepository.class);
    private final PostService service = new PostService(posts, comments, tags);

    @Test
    void associatesCommentWithPostAndAuthor() {
        Post post = new Post();
        User author = new User();
        when(posts.findById(42L)).thenReturn(Optional.of(post));

        service.addComment(42, author, "Hello");

        ArgumentCaptor<Comment> saved = ArgumentCaptor.forClass(Comment.class);
        verify(comments).save(saved.capture());
        assertSame(post, saved.getValue().getPost());
        assertSame(author, saved.getValue().getUser());
        assertEquals("Hello", saved.getValue().getText());
    }

    @Test
    void reusesTagsAndDeduplicatesInput() {
        PostForm form = new PostForm();
        form.setTitle("Title");
        form.setText("Text");
        form.setTags(" Java\tWEB\njava ");
        Tag java = new Tag();
        Tag web = new Tag();
        when(tags.findByName("java")).thenReturn(java);
        when(tags.findByName("web")).thenReturn(web);

        service.writePost(new User(), form);

        verify(tags).ensureExists("java");
        verify(tags).ensureExists("web");
        ArgumentCaptor<Post> saved = ArgumentCaptor.forClass(Post.class);
        verify(posts).save(saved.capture());
        assertEquals(2, saved.getValue().getTags().size());
        assertTrue(saved.getValue().getTags().contains(java));
        assertTrue(saved.getValue().getTags().contains(web));
    }

    @Test
    void rejectsTagsWithNonLatinCharactersOrDigits() {
        try (ValidatorFactory factory = Validation.buildDefaultValidatorFactory()) {
            PostForm form = new PostForm();
            form.setTags("Java\u2003Web");
            assertTrue(factory.getValidator().validateProperty(form, "tags").isEmpty());
            form.setTags("Java web2");
            assertFalse(factory.getValidator().validateProperty(form, "tags").isEmpty());
            form.setTags("Java веб");
            assertFalse(factory.getValidator().validateProperty(form, "tags").isEmpty());
        }
    }
}
