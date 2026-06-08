package com.icesi.tallerJPA.api.dto;

import java.time.LocalDateTime;

public class MessageDTO {
    private Long id;
    private String content;
    private LocalDateTime date;
    private UserSummaryDTO sender;
    private UserSummaryDTO receiver;

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public LocalDateTime getDate() { return date; }
    public void setDate(LocalDateTime date) { this.date = date; }
    public UserSummaryDTO getSender() { return sender; }
    public void setSender(UserSummaryDTO sender) { this.sender = sender; }
    public UserSummaryDTO getReceiver() { return receiver; }
    public void setReceiver(UserSummaryDTO receiver) { this.receiver = receiver; }
}
