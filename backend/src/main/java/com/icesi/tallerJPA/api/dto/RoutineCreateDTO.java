package com.icesi.tallerJPA.api.dto;

import jakarta.validation.constraints.NotBlank;
import java.util.List;

public class RoutineCreateDTO {
    @NotBlank(message = "El nombre es obligatorio")
    private String name;
    
    private String description;
    
    private Boolean isPredefined;
    
    private List<WorkoutRoutineDTO> exercises;

    // Getters y Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Boolean getIsPredefined() { return isPredefined; }
    public void setIsPredefined(Boolean isPredefined) { this.isPredefined = isPredefined; }
    public List<WorkoutRoutineDTO> getExercises() { return exercises; }
    public void setExercises(List<WorkoutRoutineDTO> exercises) { this.exercises = exercises; }
}
