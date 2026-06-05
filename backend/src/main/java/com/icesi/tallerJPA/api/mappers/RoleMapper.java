package com.icesi.tallerJPA.api.mappers;

import com.icesi.tallerJPA.api.dto.RoleCreateDTO;
import com.icesi.tallerJPA.api.dto.RoleDTO;
import com.icesi.tallerJPA.entity.Permission;
import com.icesi.tallerJPA.entity.Role;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.Set;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public interface RoleMapper {
    @Mapping(target = "permissions", expression = "java(mapPermissions(role.getPermissions()))")
    RoleDTO toDTO(Role role);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "users", ignore = true)
    @Mapping(target = "permissions", ignore = true)
    Role toEntity(RoleCreateDTO dto);

    @Mapping(target ="users", ignore =  true)
    @Mapping(target = "permissions", ignore = true)
    void updateEntityFromDTO(RoleCreateDTO dto, @MappingTarget Role role);

    default Set<String> mapPermissions(Set<Permission> permissions) {
        if (permissions == null) {
            return null;
        }
        return permissions.stream()
                .map(Permission::getName)
                .collect(Collectors.toSet());
    }
}
