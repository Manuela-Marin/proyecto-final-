package com.icesi.tallerJPA.service;

import com.icesi.tallerJPA.entity.Event;

import java.util.List;

public interface EventService {
    List<Event> findAll();
}
