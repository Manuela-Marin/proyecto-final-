package com.icesi.tallerJPA.service.impl;

import com.icesi.tallerJPA.entity.Event;
import com.icesi.tallerJPA.repository.EventRepository;
import com.icesi.tallerJPA.service.EventService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;

    public EventServiceImpl(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    @Override
    public List<Event> findAll() {
        return eventRepository.findAll();
    }
}
