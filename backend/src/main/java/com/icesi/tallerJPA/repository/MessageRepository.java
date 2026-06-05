package com.icesi.tallerJPA.repository;

import com.icesi.tallerJPA.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findByReceiverId(Integer receiverId);
    List<Message> findBySenderId(Integer senderId);
}
