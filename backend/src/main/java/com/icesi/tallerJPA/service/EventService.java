package com.icesi.tallerJPA.service;

import com.icesi.tallerJPA.entity.Event;

import java.util.List;

public interface EventService {
    List<Event> findAll();
    Event findById(Long id);
    Event save(Event event);
    Event update(Long id, Event event);
    void delete(Long id);
}
