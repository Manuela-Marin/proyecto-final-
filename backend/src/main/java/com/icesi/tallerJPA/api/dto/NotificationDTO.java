package com.icesi.tallerJPA.api.dto;

import java.time.LocalDate;

public class NotificationDTO {
    private Long id;
    private String content;
    private LocalDate date;
    private boolean isRead;

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    public boolean isRead() { return isRead; }
    public void setRead(boolean read) { isRead = read; }
}
