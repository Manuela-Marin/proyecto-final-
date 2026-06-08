package com.icesi.tallerJPA.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class MessageCreateDTO {
    @NotBlank(message = "El contenido no puede estar vacío")
    private String content;
    
    @NotNull(message = "El destinatario es obligatorio")
    private Integer receiverId;

    // Getters y Setters
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public Integer getReceiverId() { return receiverId; }
    public void setReceiverId(Integer receiverId) { this.receiverId = receiverId; }
}
