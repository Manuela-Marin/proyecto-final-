package com.icesi.tallerJPA.service;

import com.icesi.tallerJPA.entity.Message;
import java.util.List;

public interface MessageService {
    Message sendMessage(Integer receiverId, String content);
    List<Message> getConversation(Integer otherUserId);
    List<Message> getInbox();
    List<Message> getSentMessages();
    void deleteMessage(Long id);
}
