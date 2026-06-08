package com.icesi.tallerJPA.service;

import com.icesi.tallerJPA.entity.Notification;
import com.icesi.tallerJPA.entity.User;
import java.util.List;

public interface NotificationService {
    List<Notification> findAllByUser();
    List<Notification> findUnreadByUser();
    void markAsRead(Long id);
    void markAllAsRead();
    
    // Método para ser usado por otros servicios del backend
    void createNotification(User user, String content);
}
