package com.icesi.tallerJPA.entity;

import jakarta.persistence.*;

import java.util.List;

@Entity
public class Exercise {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;
    private Integer duration;
    private Integer difficultyLevel;
    private String urlVideo;

    @OneToMany(mappedBy = "exercise",cascade = CascadeType.ALL)
    List<WorkoutRoutine> workoutRoutineList;

    @ManyToOne
    @JoinColumn(name = "exerciseType_id")
    private ExerciseType exerciseType;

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
    public List<WorkoutRoutine> getWorkoutRoutineList() {
        return workoutRoutineList;
    }
    public void setWorkoutRoutineList(List<WorkoutRoutine> workoutRoutineList) {
        this.workoutRoutineList = workoutRoutineList;
    }
    public ExerciseType getExerciseType() {
        return exerciseType;
    }
    public void setExerciseType(ExerciseType exerciseType) {
        this.exerciseType = exerciseType;
    }
}
