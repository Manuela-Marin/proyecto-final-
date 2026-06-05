package com.icesi.tallerJPA.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Routine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;
    private LocalDateTime creationDate;
    private Boolean isPredefined;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @OneToMany(mappedBy = "routine", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<WorkoutRoutine> workoutRoutines = new ArrayList<>();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public LocalDateTime getCreationDate() { return creationDate; }
    public void setCreationDate(LocalDateTime creationDate) { this.creationDate = creationDate; }
    public Boolean getIsPredefined() { return isPredefined; }
    public void setIsPredefined(Boolean isPredefined) { this.isPredefined = isPredefined; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public List<WorkoutRoutine> getWorkoutRoutines() { return workoutRoutines; }
    public void setWorkoutRoutines(List<WorkoutRoutine> workoutRoutines) { this.workoutRoutines = workoutRoutines; }
}
