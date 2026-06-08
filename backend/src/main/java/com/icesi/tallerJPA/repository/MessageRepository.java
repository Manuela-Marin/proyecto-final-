package com.icesi.tallerJPA.repository;

import com.icesi.tallerJPA.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findByReceiverIdOrderByDateDesc(Integer receiverId);
    List<Message> findBySenderIdOrderByDateDesc(Integer senderId);
    
    @org.springframework.data.jpa.repository.Query("SELECT m FROM Message m WHERE " +
            "(m.sender.id = :userA AND m.receiver.id = :userB) OR " +
            "(m.sender.id = :userB AND m.receiver.id = :userA) " +
            "ORDER BY m.date ASC")
    List<Message> findConversation(Integer userA, Integer userB);
}
