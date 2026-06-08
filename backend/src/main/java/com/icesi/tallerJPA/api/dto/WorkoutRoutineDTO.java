package com.icesi.tallerJPA.api.dto;

public class WorkoutRoutineDTO {
    private ExerciseDTO exercise;
    private Integer repetitions;
    private Integer sets;
    private Integer timeGoal;

    public ExerciseDTO getExercise() { return exercise; }
    public void setExercise(ExerciseDTO exercise) { this.exercise = exercise; }
    public Integer getRepetitions() { return repetitions; }
    public void setRepetitions(Integer repetitions) { this.repetitions = repetitions; }
    public Integer getSets() { return sets; }
    public void setSets(Integer sets) { this.sets = sets; }
    public Integer getTimeGoal() { return timeGoal; }
    public void setTimeGoal(Integer timeGoal) { this.timeGoal = timeGoal; }
}
