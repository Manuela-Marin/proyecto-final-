package com.icesi.tallerJPA;
import com.icesi.tallerJPA.entity.Role;
import com.icesi.tallerJPA.entity.User;
import com.icesi.tallerJPA.exception.ResourceNotFoundException;
import com.icesi.tallerJPA.exception.UserWithoutRoleException;
import com.icesi.tallerJPA.repository.RoleRepository;
import com.icesi.tallerJPA.repository.UserRepository;
import com.icesi.tallerJPA.service.impl.UserServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class UserServiceImplTest {
    @Mock
    private UserRepository userRepository;

    @Mock
    private RoleRepository roleRepository;

    @InjectMocks
    private UserServiceImpl userService;

    private User user;
    private Role role;

    @BeforeEach
    void setUp() {
        role = new Role();
        role.setId(1);
        role.setName("USER");
        user = new User();
        user.setId(1);
        user.setName("Mike");
        user.setEmail("mike@test.com");
        user.setPassword("1234");
        user.setRoles(new HashSet<>(Set.of(role)));
    }

    @Test
    void findAll_ShouldReturnUsers() {
        when(userRepository.findAll()).thenReturn(List.of(user));
        List<User> result = userService.findAll();
        assertEquals(1, result.size());
        assertEquals("Mike", result.get(0).getName());
        verify(userRepository).findAll();
    }

    @Test
    void findById_WhenExists_ShouldReturnUser() {
        when(userRepository.findById(1)).thenReturn(Optional.of(user));
        Optional<User> result = userService.findById(1);
        assertTrue(result.isPresent());
        assertEquals("Mike", result.get().getName());
        verify(userRepository).findById(1);
    }

    @Test
    void save_WhenUserHasRoles_ShouldSaveUser() {
        when(roleRepository.findById(1)).thenReturn(Optional.of(role));
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        User result = userService.save(user);
        assertNotNull(result);
        assertEquals("Mike", result.getName());
        assertEquals(1, result.getRoles().size());
        verify(roleRepository).findById(1);
        verify(userRepository).save(user);
    }


    @Test
    void update_WhenUserExistsAndRolesProvided_ShouldUpdateUser() {
        User details = new User();
        details.setName("Ana");
        details.setEmail("ana@test.com");
        details.setPassword("abcd");
        Role newRole = new Role();
        newRole.setId(2);
        details.setRoles(new HashSet<>(Set.of(newRole)));
        Role managedRole = new Role();
        managedRole.setId(2);
        managedRole.setName("ADMIN");
        when(userRepository.findById(1)).thenReturn(Optional.of(user));
        when(roleRepository.findById(2)).thenReturn(Optional.of(managedRole));
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        User result = userService.update(1, details);
        assertEquals("Ana", result.getName());
        assertEquals("ana@test.com", result.getEmail());
        assertEquals("abcd", result.getPassword());
        assertEquals(1, result.getRoles().size());
        assertTrue(result.getRoles().stream().anyMatch(r -> r.getId().equals(2)));
        verify(userRepository).findById(1);
        verify(roleRepository).findById(2);
        verify(userRepository).save(user);
    }

    @Test
    void update_WhenUserExistsAndRolesNull_ShouldOnlyUpdateBasicFields() {
        User details = new User();
        details.setName("Carlos");
        details.setEmail("carlos@test.com");
        details.setPassword("xyz");
        details.setRoles(null);
        when(userRepository.findById(1)).thenReturn(Optional.of(user));
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        User result = userService.update(1, details);
        assertEquals("Carlos", result.getName());
        assertEquals("carlos@test.com", result.getEmail());
        assertEquals("xyz", result.getPassword());
        assertEquals(1, result.getRoles().size());
        verify(userRepository).findById(1);
        verify(userRepository).save(user);
        verify(roleRepository, never()).findById(anyInt());
    }

    @Test
    void delete_WhenUserExists_ShouldDelete() {
        when(userRepository.existsById(1)).thenReturn(true);
        doNothing().when(userRepository).deleteById(1);
        assertDoesNotThrow(() -> userService.delete(1));
        verify(userRepository).existsById(1);
        verify(userRepository).deleteById(1);
    }


    @Test
    void findByEmail_ShouldReturnUser() {
        when(userRepository.findByEmail("mike@test.com")).thenReturn(Optional.of(user));
        Optional<User> result = userService.findByEmail("mike@test.com");
        assertTrue(result.isPresent());
        assertEquals("mike@test.com", result.get().getEmail());
        verify(userRepository).findByEmail("mike@test.com");
    }
}
