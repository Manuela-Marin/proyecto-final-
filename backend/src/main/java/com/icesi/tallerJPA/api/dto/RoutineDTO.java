package com.icesi.tallerJPA.api.dto;

import java.util.List;

public class RoutineDTO {
    private Long id;
    private String name;
    private String description;
    private String creationDate;
    private Boolean isPredefined;
    private List<WorkoutRoutineDTO> exercises;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCreationDate() {
        return creationDate;
    }

    public void setCreationDate(String creationDate) {
        this.creationDate = creationDate;
    }

    public Boolean getIsPredefined() {
        return isPredefined;
    }

    public void setIsPredefined(Boolean isPredefined) {
        this.isPredefined = isPredefined;
    }

    public List<WorkoutRoutineDTO> getExercises() {
        return exercises;
    }

    public void setExercises(List<WorkoutRoutineDTO> exercises) {
        this.exercises = exercises;
    }
}
