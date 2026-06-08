package com.icesi.tallerJPA.api.dto;

public class EventDTO {
    private Long id;
    private String name;
    private String description;
    private String date;
    private Integer capacity;
    private PlaceSummaryDTO place;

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

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public Integer getCapacity() {
        return capacity;
    }

    public void setCapacity(Integer capacity) {
        this.capacity = capacity;
    }

    public PlaceSummaryDTO getPlace() {
        return place;
    }

    public void setPlace(PlaceSummaryDTO place) {
        this.place = place;
    }
}
