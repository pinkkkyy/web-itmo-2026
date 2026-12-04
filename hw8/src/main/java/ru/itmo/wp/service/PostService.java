package ru.itmo.wp.service;

import org.springframework.stereotype.Service;
import ru.itmo.wp.domain.Post;
import ru.itmo.wp.repository.PostRepository;

import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import ru.itmo.wp.domain.Comment;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.form.PostForm;
import ru.itmo.wp.repository.CommentRepository;
import ru.itmo.wp.repository.TagRepository;

import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.TreeSet;

@Service
public class PostService {
    private final PostRepository postRepository;

    private final CommentRepository commentRepository;
    private final TagRepository tagRepository;

    public PostService(PostRepository postRepository, CommentRepository commentRepository, TagRepository tagRepository) {
        this.postRepository = postRepository;
        this.commentRepository = commentRepository;
        this.tagRepository = tagRepository;
    }

    public Post findById(long id) {
        return postRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @Transactional
    public void addComment(long id, User user, String text) {
        Comment comment = new Comment();
        comment.setPost(findById(id));
        comment.setUser(user);
        comment.setText(text);
        commentRepository.save(comment);
    }

    @Transactional
    public void writePost(User user, PostForm form) {
        Post post = new Post();
        post.setUser(user);
        post.setTitle(form.getTitle());
        post.setText(form.getText());
        if (form.getTags() != null) {
            TreeSet<String> names = new TreeSet<>(Arrays.asList(form.getTags().toLowerCase(Locale.ROOT).split("(?U)\\s+")));
            names.remove("");
            for (String name : names) {
                tagRepository.ensureExists(name);
                post.getTags().add(tagRepository.findByName(name));
            }
        }
        postRepository.save(post);
    }

    public List<Post> findAll() {
        return postRepository.findAllByOrderByCreationTimeDesc();
    }
}
