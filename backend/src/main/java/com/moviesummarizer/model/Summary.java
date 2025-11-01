package com.moviesummarizer.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "summaries")
public class Summary {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(length = 10000)
    private String inputExcerpt;

    @Column(length = 20000)
    private String summaryText;

    private String sentiment;

    private String language;

    private long processingMs;

    private Instant createdAt = Instant.now();

    private Long userId;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getInputExcerpt() { return inputExcerpt; }
    public void setInputExcerpt(String inputExcerpt) { this.inputExcerpt = inputExcerpt; }
    public String getSummaryText() { return summaryText; }
    public void setSummaryText(String summaryText) { this.summaryText = summaryText; }
    public String getSentiment() { return sentiment; }
    public void setSentiment(String sentiment) { this.sentiment = sentiment; }
    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }
    public long getProcessingMs() { return processingMs; }
    public void setProcessingMs(long processingMs) { this.processingMs = processingMs; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
}
