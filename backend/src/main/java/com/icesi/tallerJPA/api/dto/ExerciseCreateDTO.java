package com.icesi.tallerJPA.api.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class ExerciseCreateDTO {
    
    @NotBlank(message = "El nombre es obligatorio")
    private String name;
    
    @NotBlank(message = "La descripción es obligatoria")
    private String description;
    
    @NotNull(message = "La duración es obligatoria")
    @Min(value = 1, message = "La duración mínima es 1 minuto")
    private Integer duration;
    
    @NotNull(message = "El nivel de dificultad es obligatorio")
    @Min(value = 1, message = "Dificultad mínima 1")
    @Max(value = 5, message = "Dificultad máxima 5")
    private Integer difficultyLevel;
    
    private String urlVideo;
    
    @NotNull(message = "El tipo de ejercicio es obligatorio")
    private Long exerciseTypeId;

    // Getters y Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Integer getDuration() { return duration; }
    public void setDuration(Integer duration) { this.duration = duration; }
    public Integer getDifficultyLevel() { return difficultyLevel; }
    public void setDifficultyLevel(Integer difficultyLevel) { this.difficultyLevel = difficultyLevel; }
    public String getUrlVideo() { return urlVideo; }
    public void setUrlVideo(String urlVideo) { this.urlVideo = urlVideo; }
    public Long getExerciseTypeId() { return exerciseTypeId; }
    public void setExerciseTypeId(Long exerciseTypeId) { this.exerciseTypeId = exerciseTypeId; }
}
