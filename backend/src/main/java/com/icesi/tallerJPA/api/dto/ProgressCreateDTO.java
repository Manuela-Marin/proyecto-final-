package com.icesi.tallerJPA.api.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class ProgressCreateDTO {
    @NotNull(message = "La rutina es obligatoria")
    private Long routineId;
    
    @Min(value = 0, message = "Las repeticiones no pueden ser negativas")
    private Integer repetitions;
    
    @Min(value = 0, message = "El tiempo real no puede ser negativo")
    private Integer realTime;
    
    @Min(value = 1) @Max(value = 10)
    private Integer effort;
    
    private String notes;

    // Getters y Setters
    public Long getRoutineId() { return routineId; }
    public void setRoutineId(Long routineId) { this.routineId = routineId; }
    public Integer getRepetitions() { return repetitions; }
    public void setRepetitions(Integer repetitions) { this.repetitions = repetitions; }
    public Integer getRealTime() { return realTime; }
    public void setRealTime(Integer realTime) { this.realTime = realTime; }
    public Integer getEffort() { return effort; }
    public void setEffort(Integer effort) { this.effort = effort; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
