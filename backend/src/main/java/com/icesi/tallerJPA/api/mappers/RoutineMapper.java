package com.icesi.tallerJPA.api.mappers;

import com.icesi.tallerJPA.api.dto.RoutineDTO;
import com.icesi.tallerJPA.api.dto.RoutineSummaryDTO;
import com.icesi.tallerJPA.entity.Routine;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Mapper(componentModel = "spring", unmappedSourcePolicy = ReportingPolicy.IGNORE)
public interface RoutineMapper {

    @Mapping(target = "creationDate", expression = "java(formatDateTime(routine.getCreationDate()))")
    RoutineDTO toDTO(Routine routine);

    RoutineSummaryDTO toSummaryDTO(Routine routine);

    default String formatDateTime(LocalDateTime dateTime) {
        if (dateTime == null) {
            return null;
        }
        return dateTime.format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
    }
}
