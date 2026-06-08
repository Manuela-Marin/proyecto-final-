package com.icesi.tallerJPA.api.mappers;

import com.icesi.tallerJPA.api.dto.ProgressCreateDTO;
import com.icesi.tallerJPA.api.dto.ProgressDTO;
import com.icesi.tallerJPA.api.dto.UserSummaryDTO;
import com.icesi.tallerJPA.entity.Progress;
import com.icesi.tallerJPA.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Mapper(componentModel = "spring", uses = RoutineMapper.class, unmappedSourcePolicy = ReportingPolicy.IGNORE)
public interface ProgressMapper {

    @Mapping(target = "date", expression = "java(formatDateTime(progress.getDate()))")
    @Mapping(target = "user", expression = "java(mapUser(progress.getUser()))")
    ProgressDTO toDTO(Progress progress);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "date", ignore = true)
    @Mapping(target = "routine", ignore = true)
    @Mapping(target = "user", ignore = true)
    Progress toEntity(ProgressCreateDTO dto);

    default String formatDateTime(LocalDateTime dateTime) {
        if (dateTime == null) {
            return null;
        }
        return dateTime.format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
    }

    default UserSummaryDTO mapUser(User user) {
        if (user == null) {
            return null;
        }
        UserSummaryDTO dto = new UserSummaryDTO();
        dto.setId(user.getId());
        dto.setName(user.getName());
        return dto;
    }
}
