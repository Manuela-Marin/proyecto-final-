package com.icesi.tallerJPA.api.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class WorkoutRoutineRequestDTO {
    @NotNull(message = "El ID del ejercicio es obligatorio")
    private Long exerciseId;
    
    @Min(value = 0, message = "Las repeticiones no pueden ser negativas")
    private Integer repetitions;
    
    @Min(value = 0, message = "Las series no pueden ser negativas")
    private Integer sets;
    
    @Min(value = 0, message = "El tiempo objetivo no puede ser negativo")
    private Integer timeGoal;

    public Long getExerciseId() { return exerciseId; }
    public void setExerciseId(Long exerciseId) { this.exerciseId = exerciseId; }
    public Integer getRepetitions() { return repetitions; }
    public void setRepetitions(Integer repetitions) { this.repetitions = repetitions; }
    public Integer getSets() { return sets; }
    public void setSets(Integer sets) { this.sets = sets; }
    public Integer getTimeGoal() { return timeGoal; }
    public void setTimeGoal(Integer timeGoal) { this.timeGoal = timeGoal; }
}
