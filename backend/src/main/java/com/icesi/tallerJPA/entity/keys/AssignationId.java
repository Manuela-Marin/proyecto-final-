package com.icesi.tallerJPA.entity.keys;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class AssignationId implements Serializable {

    @Column(name = "user_id")
    private Integer userId;

    @Column(name = "coach_id")
    private Integer coachId;

    public Integer getUserId() { return userId; }
    public void setUserId(Integer userId) { this.userId = userId; }
    public Integer getCoachId() { return coachId; }
    public void setCoachId(Integer coachId) { this.coachId = coachId; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o instanceof AssignationId that)
            return Objects.equals(userId, that.userId) && Objects.equals(coachId, that.coachId);
        return false;
    }

    @Override
    public int hashCode() { return Objects.hash(userId, coachId); }
}
