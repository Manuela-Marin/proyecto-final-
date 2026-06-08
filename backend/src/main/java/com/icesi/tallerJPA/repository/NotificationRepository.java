package com.icesi.tallerJPA.repository;

import com.icesi.tallerJPA.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByUserIdOrderByDateDesc(Integer userId);
    List<Notification> findByUserIdAndIsReadFalseOrderByDateDesc(Integer userId);
}
