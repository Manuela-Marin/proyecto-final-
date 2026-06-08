package com.icesi.tallerJPA.controller.rest;

import com.icesi.tallerJPA.api.dto.NotificationDTO;
import com.icesi.tallerJPA.api.mappers.NotificationMapper;
import com.icesi.tallerJPA.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/notifications")
public class NotificationRestController {

    private final NotificationService notificationService;
    private final NotificationMapper notificationMapper;

    public NotificationRestController(NotificationService notificationService, NotificationMapper notificationMapper) {
        this.notificationService = notificationService;
        this.notificationMapper = notificationMapper;
    }

    @GetMapping
    public List<NotificationDTO> getAll() {
        return notificationService.findAllByUser().stream()
                .map(notificationMapper::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/unread")
    public List<NotificationDTO> getUnread() {
        return notificationService.findUnreadByUser().stream()
                .map(notificationMapper::toDTO)
                .collect(Collectors.toList());
    }

    @PatchMapping("/{id}/read")
    public ResponseEntity<Void> markAsRead(@PathVariable Long id) {
        notificationService.markAsRead(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/read-all")
    public ResponseEntity<Void> markAllAsRead() {
        notificationService.markAllAsRead();
        return ResponseEntity.noContent().build();
    }
}
