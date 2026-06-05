package com.icesi.tallerJPA.entity;

import com.icesi.tallerJPA.entity.keys.AssignationId;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
public class Assignation {

    @EmbeddedId
    private AssignationId assignationId;

    private LocalDateTime date;

    @ManyToOne
    @MapsId("userId")
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @MapsId("coachId")
    @JoinColumn(name = "coach_id")
    private User coach;

    @OneToMany(mappedBy = "assignation", cascade = CascadeType.ALL)
    private List<Recommendation> recommendations;

    public Assignation() {
        this.assignationId = new AssignationId();
    }

    public AssignationId getAssignationId() {
        return assignationId;
    }

    public void setAssignationId(AssignationId assignationId) {
        this.assignationId = assignationId;
    }

    public LocalDateTime getDate() {
        return date;
    }

    public void setDate(LocalDateTime date) {
        this.date = date;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public User getCoach() {
        return coach;
    }

    public void setCoach(User coach) {
        this.coach = coach;
    }

    public List<Recommendation> getRecommendations() {
        return recommendations;
    }

    public void setRecommendations(List<Recommendation> recommendations) {
        this.recommendations = recommendations;
    }
}

