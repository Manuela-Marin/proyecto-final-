package com.icesi.tallerJPA.api.mappers;

import com.icesi.tallerJPA.api.dto.MessageDTO;
import com.icesi.tallerJPA.api.dto.UserSummaryDTO;
import com.icesi.tallerJPA.entity.Message;
import com.icesi.tallerJPA.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedSourcePolicy = ReportingPolicy.IGNORE)
public interface MessageMapper {

    @Mapping(target = "sender", expression = "java(mapUser(message.getSender()))")
    @Mapping(target = "receiver", expression = "java(mapUser(message.getReceiver()))")
    MessageDTO toDTO(Message message);

    default UserSummaryDTO mapUser(User user) {
        if (user == null) return null;
        UserSummaryDTO dto = new UserSummaryDTO();
        dto.setId(user.getId());
        dto.setName(user.getName());
        return dto;
    }
}
