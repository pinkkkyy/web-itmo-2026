package ru.itmo.wp.service;

import org.springframework.stereotype.Service;
import ru.itmo.wp.domain.Notice;
import ru.itmo.wp.repository.NoticeRepository;
import java.util.List;

@Service
public class NoticeService {
    private final NoticeRepository repository;

    public NoticeService(NoticeRepository repository) {
        this.repository = repository;
    }

    public List<Notice> findAll() {
        return repository.findAllByOrderByCreationTimeDescIdDesc();
    }

    public void add(String content) {
        Notice notice = new Notice();
        notice.setContent(content);
        repository.save(notice);
    }
}
