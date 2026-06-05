package com.icesi.tallerJPA.entity;

import com.icesi.tallerJPA.entity.keys.WorkoutRoutineId;
import jakarta.persistence.*;

@Entity
@Table(name = "workout_routine")
public class WorkoutRoutine {

    @EmbeddedId
    private WorkoutRoutineId id;

    @ManyToOne
    @MapsId("exerciseId")
    @JoinColumn(name = "exercise_id")
    private Exercise exercise;

    @ManyToOne
    @MapsId("routineId")
    @JoinColumn(name = "routine_id")
    private Routine routine;

    private Integer repetitions;
    private Integer sets;
    private Integer timeGoal;  // ahora es Integer, se mapeará a INTEGER en BD

    // Constructores
    public WorkoutRoutine() {}

    public WorkoutRoutine(WorkoutRoutineId id, Exercise exercise, Routine routine,
                          Integer repetitions, Integer sets, Integer timeGoal) {
        this.id = id;
        this.exercise = exercise;
        this.routine = routine;
        this.repetitions = repetitions;
        this.sets = sets;
        this.timeGoal = timeGoal;
    }

    // Getters y Setters
    public WorkoutRoutineId getId() {
        return id;
    }

    public void setId(WorkoutRoutineId id) {
        this.id = id;
    }

    public Exercise getExercise() {
        return exercise;
    }

    public void setExercise(Exercise exercise) {
        this.exercise = exercise;
    }

    public Routine getRoutine() {
        return routine;
    }

    public void setRoutine(Routine routine) {
        this.routine = routine;
    }

    public Integer getRepetitions() {
        return repetitions;
    }

    public void setRepetitions(Integer repetitions) {
        this.repetitions = repetitions;
    }

    public Integer getSets() {
        return sets;
    }

    public void setSets(Integer sets) {
        this.sets = sets;
    }

    public Integer getTimeGoal() {
        return timeGoal;
    }

    public void setTimeGoal(Integer timeGoal) {
        this.timeGoal = timeGoal;
    }
}