package com.icesi.tallerJPA.entity.keys;

import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class WorkoutRoutineId implements Serializable {

    private Long exerciseId;
    private Long routineId;

    public WorkoutRoutineId() {}

    public WorkoutRoutineId(Long exerciseId, Long routineId) {
        this.exerciseId = exerciseId;
        this.routineId = routineId;
    }

    // Getters y Setters
    public Long getExerciseId() {
        return exerciseId;
    }

    public void setExerciseId(Long exerciseId) {
        this.exerciseId = exerciseId;
    }

    public Long getRoutineId() {
        return routineId;
    }

    public void setRoutineId(Long routineId) {
        this.routineId = routineId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        WorkoutRoutineId that = (WorkoutRoutineId) o;
        return Objects.equals(exerciseId, that.exerciseId) &&
                Objects.equals(routineId, that.routineId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(exerciseId, routineId);
    }
}