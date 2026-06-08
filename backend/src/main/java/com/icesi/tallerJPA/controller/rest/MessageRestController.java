package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.MessageCreateDTO;
import com.icesi.tallerJPA.api.dto.MessageDTO;
import com.icesi.tallerJPA.api.mappers.MessageMapper;
import com.icesi.tallerJPA.service.MessageService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/messages")
public class MessageRestController {

    private final MessageService messageService;
    private final MessageMapper messageMapper;

    public MessageRestController(MessageService messageService, MessageMapper messageMapper) {
        this.messageService = messageService;
        this.messageMapper = messageMapper;
    }

    @PostMapping
    public ResponseEntity<MessageDTO> sendMessage(@Valid @RequestBody MessageCreateDTO dto) {
        return ResponseEntity.ok(messageMapper.toDTO(messageService.sendMessage(dto.getReceiverId(), dto.getContent())));
    }

    @GetMapping("/conversation/{otherUserId}")
    public List<MessageDTO> getConversation(@PathVariable Integer otherUserId) {
        return messageService.getConversation(otherUserId).stream()
                .map(messageMapper::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/inbox")
    public List<MessageDTO> getInbox() {
        return messageService.getInbox().stream()
                .map(messageMapper::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/sent")
    public List<MessageDTO> getSent() {
        return messageService.getSentMessages().stream()
                .map(messageMapper::toDTO)
                .collect(Collectors.toList());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMessage(@PathVariable Long id) {
        messageService.deleteMessage(id);
        return ResponseEntity.noContent().build();
    }
}
