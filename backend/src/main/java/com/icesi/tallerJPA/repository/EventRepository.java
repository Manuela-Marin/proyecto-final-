package com.icesi.tallerJPA.repository;

import com.icesi.tallerJPA.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByDateAfter(LocalDate date);
    List<Event> findByPlaceId(Long placeId);
}
