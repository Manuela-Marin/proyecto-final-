package com.icesi.tallerJPA.api.mappers;

import com.icesi.tallerJPA.api.dto.RoutineCreateDTO;
import com.icesi.tallerJPA.api.dto.RoutineDTO;
import com.icesi.tallerJPA.api.dto.RoutineSummaryDTO;
import com.icesi.tallerJPA.entity.Routine;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

import com.icesi.tallerJPA.api.dto.WorkoutRoutineDTO;
import com.icesi.tallerJPA.entity.WorkoutRoutine;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Mapper(componentModel = "spring", uses = {ExerciseMapper.class}, unmappedSourcePolicy = ReportingPolicy.IGNORE)
public interface RoutineMapper {

    @Mapping(target = "creationDate", expression = "java(formatDateTime(routine.getCreationDate()))")
    @Mapping(target = "exercises", source = "workoutRoutines")
    RoutineDTO toDTO(Routine routine);

    RoutineSummaryDTO toSummaryDTO(Routine routine);

    WorkoutRoutineDTO toWorkoutRoutineDTO(WorkoutRoutine workoutRoutine);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "creationDate", ignore = true)
    @Mapping(target = "user", ignore = true)
    @Mapping(target = "workoutRoutines", ignore = true)
    Routine toEntity(RoutineCreateDTO dto);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "creationDate", ignore = true)
    @Mapping(target = "user", ignore = true)
    @Mapping(target = "workoutRoutines", ignore = true)
    void updateEntityFromDTO(RoutineCreateDTO dto, @MappingTarget Routine routine);

    default String formatDateTime(LocalDateTime dateTime) {
        if (dateTime == null) {
            return null;
        }
        return dateTime.format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
    }
}
