package com.icesi.tallerJPA.api.dto;

public class ProgressDTO {
    private Long id;
    private String date;
    private Integer repetitions;
    private Integer realTime;
    private Integer effort;
    private String notes;
    private RoutineSummaryDTO routine;
    private UserSummaryDTO user;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public Integer getRepetitions() {
        return repetitions;
    }

    public void setRepetitions(Integer repetitions) {
        this.repetitions = repetitions;
    }

    public Integer getRealTime() {
        return realTime;
    }

    public void setRealTime(Integer realTime) {
        this.realTime = realTime;
    }

    public Integer getEffort() {
        return effort;
    }

    public void setEffort(Integer effort) {
        this.effort = effort;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public RoutineSummaryDTO getRoutine() {
        return routine;
    }

    public void setRoutine(RoutineSummaryDTO routine) {
        this.routine = routine;
    }

    public UserSummaryDTO getUser() {
        return user;
    }

    public void setUser(UserSummaryDTO user) {
        this.user = user;
    }
}
