package com.icesi.tallerJPA.api.mappers;

import com.icesi.tallerJPA.api.dto.ExerciseDTO;
import com.icesi.tallerJPA.api.dto.ExerciseTypeDTO;
import com.icesi.tallerJPA.entity.Exercise;
import com.icesi.tallerJPA.entity.ExerciseType;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedSourcePolicy = ReportingPolicy.IGNORE)
public interface ExerciseMapper {

    ExerciseDTO toDTO(Exercise exercise);

    ExerciseTypeDTO toExerciseTypeDTO(ExerciseType exerciseType);
}
