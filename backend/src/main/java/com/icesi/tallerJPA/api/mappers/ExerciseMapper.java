package com.icesi.tallerJPA.api.mappers;

import com.icesi.tallerJPA.api.dto.ExerciseCreateDTO;
import com.icesi.tallerJPA.api.dto.ExerciseDTO;
import com.icesi.tallerJPA.api.dto.ExerciseTypeDTO;
import com.icesi.tallerJPA.entity.Exercise;
import com.icesi.tallerJPA.entity.ExerciseType;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;
import org.mapstruct.MappingTarget;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring", unmappedSourcePolicy = ReportingPolicy.IGNORE)
public interface ExerciseMapper {

    ExerciseDTO toDTO(Exercise exercise);

    ExerciseTypeDTO toExerciseTypeDTO(ExerciseType exerciseType);

    @Mapping(target = "exerciseType", ignore = true)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "workoutRoutineList", ignore = true)
    Exercise toEntity(ExerciseCreateDTO dto);

    @Mapping(target = "exerciseType", ignore = true)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "workoutRoutineList", ignore = true)
    void updateEntityFromDTO(ExerciseCreateDTO dto, @MappingTarget Exercise exercise);
}

