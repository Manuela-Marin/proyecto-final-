package com.icesi.tallerJPA.api.mappers;

import com.icesi.tallerJPA.api.dto.NotificationDTO;
import com.icesi.tallerJPA.entity.Notification;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedSourcePolicy = ReportingPolicy.IGNORE)
public interface NotificationMapper {
    NotificationDTO toDTO(Notification notification);
}
