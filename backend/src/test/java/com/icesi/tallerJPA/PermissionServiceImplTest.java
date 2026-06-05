package com.icesi.tallerJPA;

import com.icesi.tallerJPA.entity.Permission;
import com.icesi.tallerJPA.exception.ResourceNotFoundException;
import com.icesi.tallerJPA.repository.PermissionRepository;
import com.icesi.tallerJPA.service.impl.PermissionServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.junit.jupiter.api.Assertions.*;

import java.util.List;
import java.util.Optional;

import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class PermissionServiceImplTest {

    @Mock
    private PermissionRepository permissionRepository;

    @InjectMocks
    private PermissionServiceImpl permissionService;

    private Permission permission;

    @BeforeEach
    void setUp() {
        permission = new Permission();
        permission.setId(1);
        permission.setName("CREATE_USER");
        permission.setDescription("creae usuarios");

    }

    @Test
    void findAll_ShouldReturnPermissions() {
        when(permissionRepository.findAll()).thenReturn(List.of(permission));
        List<Permission> result = permissionService.findAll();
        assertEquals(1, result.size());
        assertEquals("CREATE_USER", result.get(0).getName());
        verify(permissionRepository).findAll();
    }

    @Test
    void findById_WhenExists_ShouldReturnPermission() {
        when(permissionRepository.findById(1)).thenReturn(Optional.of(permission));
        Optional<Permission> result = permissionService.findById(1);
        assertTrue(result.isPresent());
        assertEquals("CREATE_USER", result.get().getName());
        verify(permissionRepository).findById(1);
    }

    @Test
    void save_ShouldPersistPermission() {
        when(permissionRepository.save(permission)).thenReturn(permission);
        Permission result = permissionService.save(permission);
        assertNotNull(result);
        assertEquals("CREATE_USER", result.getName());
        verify(permissionRepository).save(permission);
    }

    @Test
    void update_WhenPermissionExists_ShouldUpdateAndReturnPermission() {
        Permission details = new Permission();
        details.setName("EDIT_USER");
        details.setDescription("editar usuarios");
        when(permissionRepository.findById(1)).thenReturn(Optional.of(permission));
        when(permissionRepository.save(any(Permission.class))).thenAnswer(invocation -> invocation.getArgument(0));
        Permission result = permissionService.update(1, details);
        assertEquals("EDIT_USER", result.getName());
        assertEquals("editar usuarios", result.getDescription());
        verify(permissionRepository).findById(1);
        verify(permissionRepository).save(permission);

    }

    @Test
    void update_WhenPermissionDoesNotExist_ShouldThrowException() {
        Permission details = new Permission();
        details.setName("EDIT_USER");
        details.setDescription("editar usuarios");
        when(permissionRepository.findById(1)).thenReturn(Optional.empty());
        ResourceNotFoundException ex = assertThrows(ResourceNotFoundException.class, () -> permissionService.update(1, details));
        assertEquals("Permission not found with id: 1", ex.getMessage());
        verify(permissionRepository).findById(1);
        verify(permissionRepository, never()).save(any());
    }

    @Test
    void delete_WhenPermissionExists_ShouldDelete() {
        when(permissionRepository.existsById(1)).thenReturn(true);
        doNothing().when(permissionRepository).deleteById(1);
        assertDoesNotThrow(() -> permissionService.delete(1));
        verify(permissionRepository).existsById(1);
        verify(permissionRepository).deleteById(1);
    }

    @Test
    void delete_WhenPermissionDoesNotExist_ShouldThrowException() {
        when(permissionRepository.existsById(1)).thenReturn(false);
        ResourceNotFoundException ex = assertThrows(ResourceNotFoundException.class, () -> permissionService.delete(1));
        assertEquals("Permission not found with id: 1", ex.getMessage());
        verify(permissionRepository).existsById(1);
        verify(permissionRepository, never()).deleteById(anyInt());
    }

    @Test
    void findByName_ShouldReturnPermission() {
        when(permissionRepository.findByName("CREATE_USER")).thenReturn(Optional.of(permission));
        Optional<Permission> result = permissionService.findByName("CREATE_USER");
        assertTrue(result.isPresent());
        assertEquals("CREATE_USER", result.get().getName());
        verify(permissionRepository).findByName("CREATE_USER");
    }
}