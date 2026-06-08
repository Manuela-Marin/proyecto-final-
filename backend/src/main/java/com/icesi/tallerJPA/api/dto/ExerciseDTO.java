package com.icesi.tallerJPA.api.dto;

public class ExerciseDTO {
    private Long id;
    private String name;
    private String description;
    private Integer duration;
    private Integer difficultyLevel;
    private String urlVideo;
    private ExerciseTypeDTO exerciseType;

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

    public Integer getDuration() {
        return duration;
    }

    public void setDuration(Integer duration) {
        this.duration = duration;
    }

    public Integer getDifficultyLevel() {
        return difficultyLevel;
    }

    public void setDifficultyLevel(Integer difficultyLevel) {
        this.difficultyLevel = difficultyLevel;
    }

    public String getUrlVideo() {
        return urlVideo;
    }

    public void setUrlVideo(String urlVideo) {
        this.urlVideo = urlVideo;
    }

    public ExerciseTypeDTO getExerciseType() {
        return exerciseType;
    }

    public void setExerciseType(ExerciseTypeDTO exerciseType) {
        this.exerciseType = exerciseType;
    }
}
