package com.icesi.tallerJPA.api.mappers;

import com.icesi.tallerJPA.api.dto.EventCreateDTO;
import com.icesi.tallerJPA.api.dto.EventDTO;
import com.icesi.tallerJPA.api.dto.PlaceSummaryDTO;
import com.icesi.tallerJPA.entity.Event;
import com.icesi.tallerJPA.entity.Place;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Mapper(componentModel = "spring", unmappedSourcePolicy = ReportingPolicy.IGNORE)
public interface EventMapper {

    @Mapping(target = "date", expression = "java(formatDate(event.getDate()))")
    EventDTO toDTO(Event event);

    PlaceSummaryDTO toPlaceSummaryDTO(Place place);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "place", ignore = true)
    @Mapping(target = "eventUsers", ignore = true)
    Event toEntity(EventCreateDTO dto);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "place", ignore = true)
    @Mapping(target = "eventUsers", ignore = true)
    void updateEntityFromDTO(EventCreateDTO dto, @MappingTarget Event event);

    default String formatDate(LocalDate date) {
        if (date == null) {
            return null;
        }
        return date.format(DateTimeFormatter.ISO_LOCAL_DATE);
    }
}
