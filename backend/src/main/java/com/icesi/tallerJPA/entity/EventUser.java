package com.icesi.tallerJPA.entity;

import com.icesi.tallerJPA.entity.keys.EventUserId;
import jakarta.persistence.*;

@Entity
public class EventUser {

    @EmbeddedId
    private EventUserId eventUserId;

    @ManyToOne
    @MapsId("userId")
    @JoinColumn(name =  "user_id")
    private User user;

    @ManyToOne
    @MapsId("eventId")
    @JoinColumn(name =  "event_id")
    private Event event;

    public EventUserId getEventUserId() {
        return eventUserId;
    }

    public void setEventUserId(EventUserId eventUserId) {
        this.eventUserId = eventUserId;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Event getEvent() {
        return event;
    }

    public void setEvent(Event event) {
        this.event = event;
    }
}
