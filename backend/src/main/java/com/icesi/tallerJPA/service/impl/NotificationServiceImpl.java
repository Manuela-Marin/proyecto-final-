package com.icesi.tallerJPA.service.impl;

import com.icesi.tallerJPA.entity.Notification;
import com.icesi.tallerJPA.entity.User;
import com.icesi.tallerJPA.exception.ResourceNotFoundException;
import com.icesi.tallerJPA.repository.NotificationRepository;
import com.icesi.tallerJPA.repository.UserRepository;
import com.icesi.tallerJPA.service.NotificationService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationServiceImpl(NotificationRepository notificationRepository, UserRepository userRepository) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado: " + email));
    }

    @Override
    public List<Notification> findAllByUser() {
        User user = getCurrentUser();
        return notificationRepository.findByUserIdOrderByDateDesc(user.getId());
    }

    @Override
    public List<Notification> findUnreadByUser() {
        User user = getCurrentUser();
        return notificationRepository.findByUserIdAndIsReadFalseOrderByDateDesc(user.getId());
    }

    @Override
    @Transactional
    public void markAsRead(Long id) {
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notificación no encontrada: " + id));
        
        User user = getCurrentUser();
        if (!notification.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("No tienes permiso para modificar esta notificación");
        }

        notification.setRead(true);
        notificationRepository.save(notification);
    }

    @Override
    @Transactional
    public void markAllAsRead() {
        User user = getCurrentUser();
        List<Notification> unread = notificationRepository.findByUserIdAndIsReadFalseOrderByDateDesc(user.getId());
        unread.forEach(n -> n.setRead(true));
        notificationRepository.saveAll(unread);
    }

    @Override
    @Transactional
    public void createNotification(User user, String content) {
        Notification notification = new Notification();
        notification.setUser(user);
        notification.setContent(content);
        notification.setDate(LocalDate.now());
        notification.setRead(false);
        notificationRepository.save(notification);
    }
}
