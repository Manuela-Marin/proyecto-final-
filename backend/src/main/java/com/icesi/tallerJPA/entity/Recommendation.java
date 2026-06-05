package com.icesi.tallerJPA.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
public class Recommendation {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String description;
    private LocalDateTime date;

    @ManyToOne
    @JoinColumns({
            @JoinColumn(name = "user_id", referencedColumnName = "user_id"),
            @JoinColumn(name = "coach_id", referencedColumnName = "coach_id")
    })
    private Assignation assignation;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDateTime getDate() {
        return date;
    }

    public void setDate(LocalDateTime date) {
        this.date = date;
    }

    public Assignation getAssignation() {
        return assignation;
    }

    public void setAssignation(Assignation assignation) {
        this.assignation = assignation;
    }
}
