package com.icesi.tallerJPA;

import com.icesi.tallerJPA.entity.Permission;
import com.icesi.tallerJPA.entity.Role;
import com.icesi.tallerJPA.exception.ResourceNotFoundException;
import com.icesi.tallerJPA.exception.RoleWithoutPermissionException;
import com.icesi.tallerJPA.repository.PermissionRepository;
import com.icesi.tallerJPA.repository.RoleRepository;
import com.icesi.tallerJPA.service.impl.RoleServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class RoleServiceImplTest {

    @Mock
    private RoleRepository roleRepository;

    @Mock
    private PermissionRepository permissionRepository;

    @InjectMocks
    private RoleServiceImpl roleService;

    private Role role;
    private Permission permission;

    @BeforeEach
    void setUp() {
        permission = new Permission();
        permission.setId(1);
        permission.setName("VIEW_USER");
        permission.setDescription("Ver usuarios");

        role = new Role();
        role.setId(1);
        role.setName("ADMIN");
        role.setPermissions(new HashSet<>(Set.of(permission)));
    }

    @Test
    void findAll_ShouldReturnRoles(){
        when(roleRepository.findAll()).thenReturn(List.of(role));
        List<Role> result = roleService.findAll();
        assertEquals(1, result.size());
        assertEquals("ADMIN", result.get(0).getName());
        verify(roleRepository).findAll();
    }

    @Test
    void findById_WhenExists_ShouldReturnRole() {
        when(roleRepository.findById(1)).thenReturn(Optional.of(role));
        Optional<Role> result = roleService.findById(1);
        assertTrue(result.isPresent());
        assertEquals("ADMIN", result.get().getName());
        verify(roleRepository).findById(1);
    }

    @Test
    void save_WhenRoleHasPermissions_ShouldSaveRole() {
        when(permissionRepository.findById(1)).thenReturn(Optional.of(permission));
        when(roleRepository.save(any(Role.class))).thenAnswer(invocation -> invocation.getArgument(0));
        Role result = roleService.save(role);
        assertNotNull(result);
        assertEquals("ADMIN", result.getName());
        assertEquals(1, result.getPermissions().size());
        verify(permissionRepository).findById(1);
        verify(roleRepository).save(role);
    }

    @Test
    void save_WhenRoleHasNoPermissions_ShouldThrowException() {
        role.setPermissions(new HashSet<>());
        RoleWithoutPermissionException ex = assertThrows(RoleWithoutPermissionException.class, () -> roleService.save(role));
        assertEquals("Role must have at least one permission", ex.getMessage());
        verify(permissionRepository, never()).save(any());
    }

    @Test
    void save_WhenPermissionDoesNotExist_ShouldThrowException() {
        when(permissionRepository.findById(1)).thenReturn(Optional.empty());
        ResourceNotFoundException ex = assertThrows(ResourceNotFoundException.class, () -> roleService.save(role));
        assertEquals("Permission not found with id: 1", ex.getMessage());
        verify(permissionRepository).findById(1);
        verify(roleRepository, never()).save(any());
    }

    @Test
    void update_WhenRoleExistsAndPermissionsProvided_ShouldUpdateRole() {
        Role details = new Role();
        details.setName("COACH");

        Permission newPermission = new Permission();
        newPermission.setId(2);

        details.setPermissions(new HashSet<>(Set.of(newPermission)));

        Permission managedPermission = new Permission();
        managedPermission.setId(2);
        managedPermission.setName("VIEW_REPORTS");

        when(roleRepository.findById(1)).thenReturn(Optional.of(role));
        when(permissionRepository.findById(2)).thenReturn(Optional.of(managedPermission));
        when(roleRepository.save(any(Role.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Role result = roleService.update(1, details);

        assertEquals("COACH", result.getName());
        assertEquals(1, result.getPermissions().size());
        assertTrue(result.getPermissions().stream().anyMatch(p -> p.getId().equals(2)));
        verify(roleRepository).findById(1);
        verify(permissionRepository).findById(2);
        verify(roleRepository).save(role);
    }

    @Test
    void update_WhenRoleExistsAndPermissionsAreNull_ShouldOnlyUpdateName() {
        Role details = new Role();
        details.setName("USER");
        details.setPermissions(null);
        when(roleRepository.findById(1)).thenReturn(Optional.of(role));
        when(roleRepository.save(any(Role.class))).thenAnswer(invocation -> invocation.getArgument(0));
        Role result = roleService.update(1, details);
        assertEquals("USER", result.getName());
        assertEquals(1, result.getPermissions().size());
        verify(roleRepository).findById(1);
        verify(roleRepository).save(role);
        verify(permissionRepository, never()).findById(anyInt());
    }

     @Test
    void update_WhenRoleDoesNotExist_ShouldThrowException() {
         Role details = new Role();
         details.setName("COACH");
         when(roleRepository.findById(1)).thenReturn(Optional.empty());
         ResourceNotFoundException ex = assertThrows(ResourceNotFoundException.class, () -> roleService.update(1, details));
         assertEquals("Role not found with id: 1", ex.getMessage());
         verify(roleRepository).findById(1);
         verify(roleRepository, never()).save(any());
    }

    @Test
    void update_WhenPermissionsEmpty_ShouldThrowException() {
        Role details = new Role();
        details.setName("COACH");
        details.setPermissions(new HashSet<>());
        when(roleRepository.findById(1)).thenReturn(Optional.of(role));
        RoleWithoutPermissionException ex = assertThrows(RoleWithoutPermissionException.class, () -> roleService.update(1, details));
        assertEquals("Role must have at least one permission", ex.getMessage());
        verify(roleRepository).findById(1);
        verify(roleRepository, never()).save(any());
    }

    @Test
    void update_WhenPermissionNotFound_ShouldThrowException() {
        Role details = new Role();
        details.setName("COACH");
        Permission missingPermission = new Permission();
        missingPermission.setId(99);
        details.setPermissions(new HashSet<>(Set.of(missingPermission)));
        when(roleRepository.findById(1)).thenReturn(Optional.of(role));
        when(permissionRepository.findById(99)).thenReturn(Optional.empty());
        ResourceNotFoundException ex = assertThrows(ResourceNotFoundException.class, () -> roleService.update(1, details));
        assertEquals("Permission not found with id: 99", ex.getMessage());
        verify(roleRepository).findById(1);
        verify(permissionRepository).findById(99);
        verify(roleRepository, never()).save(any());
    }

    @Test
    void delete_WhenRoleExists_ShouldDelete() {
        when(roleRepository.existsById(1)).thenReturn(true);
        doNothing().when(roleRepository).deleteById(1);
        assertDoesNotThrow(() -> roleService.delete(1));
        verify(roleRepository).existsById(1);
        verify(roleRepository).deleteById(1);
    }

    @Test
    void delete_WhenRoleDoesNotExist_ShouldThrowException() {
        when(roleRepository.existsById(1)).thenReturn(false);
        ResourceNotFoundException ex = assertThrows(ResourceNotFoundException.class, () -> roleService.delete(1));
        assertEquals("Role not found with id: 1", ex.getMessage());
        verify(roleRepository).existsById(1);
        verify(roleRepository, never()).deleteById(anyInt());
    }

    @Test
    void findByName_ShouldReturnRole() {
        when(roleRepository.findByName("ADMIN")).thenReturn(Optional.of(role));
        Optional<Role> result = roleService.findByName("ADMIN");
        assertTrue(result.isPresent());
        assertEquals("ADMIN", result.get().getName());
        verify(roleRepository).findByName("ADMIN");
    }
}


