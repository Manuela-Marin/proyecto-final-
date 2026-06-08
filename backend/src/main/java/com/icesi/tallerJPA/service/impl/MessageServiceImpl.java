package com.icesi.tallerJPA.service.impl;

import com.icesi.tallerJPA.entity.Message;
import com.icesi.tallerJPA.entity.User;
import com.icesi.tallerJPA.exception.ResourceNotFoundException;
import com.icesi.tallerJPA.repository.MessageRepository;
import com.icesi.tallerJPA.repository.UserRepository;
import com.icesi.tallerJPA.service.MessageService;
import com.icesi.tallerJPA.service.NotificationService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class MessageServiceImpl implements MessageService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public MessageServiceImpl(MessageRepository messageRepository, UserRepository userRepository, NotificationService notificationService) {
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado: " + email));
    }

    @Override
    @Transactional
    public Message sendMessage(Integer receiverId, String content) {
        User sender = getCurrentUser();
        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() -> new ResourceNotFoundException("Destinatario no encontrado con id: " + receiverId));

        Message message = new Message();
        message.setSender(sender);
        message.setReceiver(receiver);
        message.setContent(content);
        message.setDate(LocalDateTime.now());

        Message saved = messageRepository.save(message);
        
        // Notificar al destinatario de forma persistente
        notificationService.createNotification(receiver, "Has recibido un nuevo mensaje de " + sender.getName());
        
        return saved;
    }

    @Override
    public List<Message> getConversation(Integer otherUserId) {
        User currentUser = getCurrentUser();
        return messageRepository.findConversation(currentUser.getId(), otherUserId);
    }

    @Override
    public List<Message> getInbox() {
        User currentUser = getCurrentUser();
        return messageRepository.findByReceiverIdOrderByDateDesc(currentUser.getId());
    }

    @Override
    public List<Message> getSentMessages() {
        User currentUser = getCurrentUser();
        return messageRepository.findBySenderIdOrderByDateDesc(currentUser.getId());
    }

    @Override
    @Transactional
    public void deleteMessage(Long id) {
        Message message = messageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Mensaje no encontrado: " + id));
        
        User currentUser = getCurrentUser();
        // Solo el emisor o el receptor pueden borrar el mensaje (de su vista, técnicamente se borra de la BD aquí)
        if (!message.getSender().getId().equals(currentUser.getId()) && 
            !message.getReceiver().getId().equals(currentUser.getId())) {
            throw new AccessDeniedException("No tienes permiso para eliminar este mensaje");
        }

        messageRepository.delete(message);
    }
}
