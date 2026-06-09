package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.MessageCreateDTO;
import com.icesi.tallerJPA.api.dto.MessageDTO;
import com.icesi.tallerJPA.api.mappers.MessageMapper;
import com.icesi.tallerJPA.service.MessageService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/messages")
public class MessageRestController {

    private final MessageService messageService;
    private final MessageMapper messageMapper;
    private final SimpMessagingTemplate messagingTemplate;

    public MessageRestController(MessageService messageService, MessageMapper messageMapper, SimpMessagingTemplate messagingTemplate) {
        this.messageService = messageService;
        this.messageMapper = messageMapper;
        this.messagingTemplate = messagingTemplate;
    }

    @PostMapping
    public ResponseEntity<MessageDTO> sendMessage(@Valid @RequestBody MessageCreateDTO dto) {
        MessageDTO saved = messageMapper.toDTO(messageService.sendMessage(dto.getReceiverId(), dto.getContent()));
        if (saved.getReceiver() != null) {
            messagingTemplate.convertAndSend("/topic/messages/" + saved.getReceiver().getId(), saved);
        }
        if (saved.getSender() != null) {
            messagingTemplate.convertAndSend("/topic/messages/" + saved.getSender().getId(), saved);
        }
        return ResponseEntity.ok(saved);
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
