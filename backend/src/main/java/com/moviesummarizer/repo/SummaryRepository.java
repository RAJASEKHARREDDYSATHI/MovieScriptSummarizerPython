package com.moviesummarizer.repo;

import com.moviesummarizer.model.Summary;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SummaryRepository extends JpaRepository<Summary, Long> {
    List<Summary> findByUserIdOrderByCreatedAtDesc(Long userId);
}
