package com.icesi.tallerJPA.service.impl;

import com.icesi.tallerJPA.entity.Progress;
import com.icesi.tallerJPA.entity.Routine;
import com.icesi.tallerJPA.entity.User;
import com.icesi.tallerJPA.exception.ResourceNotFoundException;
import com.icesi.tallerJPA.repository.ProgressRepository;
import com.icesi.tallerJPA.repository.RoutineRepository;
import com.icesi.tallerJPA.repository.UserRepository;
import com.icesi.tallerJPA.service.ProgressService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.icesi.tallerJPA.service.NotificationService;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ProgressServiceImpl implements ProgressService {

    private final ProgressRepository progressRepository;
    private final UserRepository userRepository;
    private final RoutineRepository routineRepository;
    private final NotificationService notificationService;

    public ProgressServiceImpl(ProgressRepository progressRepository, UserRepository userRepository, RoutineRepository routineRepository, NotificationService notificationService) {
        this.progressRepository = progressRepository;
        this.userRepository = userRepository;
        this.routineRepository = routineRepository;
        this.notificationService = notificationService;
    }

    @Override
    public List<Progress> findAll(Integer userId, Long routineId) {
        if (userId != null && routineId != null) {
            // Podríamos agregar un método en el repo, por ahora filtramos en memoria o usamos streams
            return progressRepository.findByUserIdOrderByDateDesc(userId).stream()
                    .filter(p -> p.getRoutine().getId().equals(routineId))
                    .toList();
        }
        if (userId != null) {
            return progressRepository.findByUserIdOrderByDateDesc(userId);
        }
        if (routineId != null) {
            return progressRepository.findByRoutineId(routineId);
        }
        return progressRepository.findAll();
    }

    @Override
    public Progress findById(Long id) {
        return progressRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Progreso no encontrado con id: " + id));
    }

    @Override
    @Transactional
    public Progress save(Progress progress) {
        progress.setDate(LocalDateTime.now());
        
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado: " + email));
        progress.setUser(user);
        
        Progress saved = progressRepository.save(progress);
        notificationService.createNotification(user, "Has registrado una nueva sesión de entrenamiento: " + (saved.getRoutine() != null ? saved.getRoutine().getName() : "Sesión libre"));
        return saved;
    }

    @Override
    @Transactional
    public Progress update(Long id, Progress progressDetails, Long routineId) {
        Progress progress = findById(id);
        
        // Validación de dueño
        String currentEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        if (!progress.getUser().getEmail().equals(currentEmail)) {
            throw new AccessDeniedException("No tienes permiso para modificar este progreso");
        }

        progress.setRepetitions(progressDetails.getRepetitions());
        progress.setRealTime(progressDetails.getRealTime());
        progress.setEffort(progressDetails.getEffort());
        progress.setNotes(progressDetails.getNotes());

        if (routineId != null) {
            Routine routine = routineRepository.findById(routineId)
                    .orElseThrow(() -> new ResourceNotFoundException("Rutina no encontrada: " + routineId));
            progress.setRoutine(routine);
        }

        return progressRepository.save(progress);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Progress progress = findById(id);
        
        // Validación de dueño
        String currentEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        if (!progress.getUser().getEmail().equals(currentEmail)) {
            throw new AccessDeniedException("No tienes permiso para eliminar este progreso");
        }

        progressRepository.delete(progress);
    }
}
