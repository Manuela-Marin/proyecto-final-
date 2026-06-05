package com.icesi.tallerJPA.api.mappers;

import com.icesi.tallerJPA.api.dto.PermissionCreateDTO;
import com.icesi.tallerJPA.api.dto.PermissionDTO;
import com.icesi.tallerJPA.entity.Permission;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface PermissionMapper {
    PermissionDTO toDTO(Permission permission);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "roles", ignore = true)
    Permission toEntity(PermissionCreateDTO dto);

    @Mapping(target = "roles", ignore = true)
    void updateEntityFromDTO(PermissionCreateDTO dto, @MappingTarget Permission permission);
}
