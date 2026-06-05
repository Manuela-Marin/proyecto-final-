package com.icesi.tallerJPA.entity.keys;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class EventUserId implements Serializable {

    @Column(name = "user_id")
    private Integer userId;    // FIX: Integer para coincidir con User.id

    @Column(name = "event_id")
    private Long eventId;

    public Integer getUserId() { return userId; }
    public void setUserId(Integer userId) { this.userId = userId; }
    public Long getEventId() { return eventId; }
    public void setEventId(Long eventId) { this.eventId = eventId; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o instanceof EventUserId that)
            return Objects.equals(userId, that.userId) && Objects.equals(eventId, that.eventId);
        return false;
    }

    @Override
    public int hashCode() { return Objects.hash(userId, eventId); }
}
