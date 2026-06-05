package com.icesi.tallerJPA.api.mappers;

import com.icesi.tallerJPA.api.dto.UserCreateDTO;
import com.icesi.tallerJPA.api.dto.UserDTO;
import com.icesi.tallerJPA.entity.Role;
import com.icesi.tallerJPA.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.Set;
import java.util.stream.Collectors;


@Mapper(componentModel = "spring")
public interface UserMapper {
    @Mapping(target = "roles", expression = "java(mapRoles(user.getRoles()))")
    UserDTO toDTO(User user);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "roles", ignore = true)
    User toEntity(UserCreateDTO dto);

    @Mapping(target = "roles", ignore = true)
    void updateEntityFromDTO(UserCreateDTO dto, @MappingTarget User user);

    default Set<String> mapRoles(Set<Role> roles) {
        if (roles == null) {
            return null;
        }
        return roles.stream()
                    .map(Role::getName)
                    .collect(Collectors.toSet());
    }


}
