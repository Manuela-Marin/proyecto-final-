package com.icesi.tallerJPA.service.impl;

import com.icesi.tallerJPA.entity.Routine;
import com.icesi.tallerJPA.entity.User;
import com.icesi.tallerJPA.entity.WorkoutRoutine;
import com.icesi.tallerJPA.exception.ResourceNotFoundException;
import com.icesi.tallerJPA.repository.ExerciseRepository;
import com.icesi.tallerJPA.repository.RoutineRepository;
import com.icesi.tallerJPA.repository.UserRepository;
import com.icesi.tallerJPA.service.NotificationService;
import com.icesi.tallerJPA.service.RoutineService;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RoutineServiceImpl implements RoutineService {

    private final RoutineRepository routineRepository;
    private final UserRepository userRepository;
    private final ExerciseRepository exerciseRepository;
    private final NotificationService notificationService;

    public RoutineServiceImpl(RoutineRepository routineRepository, UserRepository userRepository, ExerciseRepository exerciseRepository, NotificationService notificationService) {
        this.routineRepository = routineRepository;
        this.userRepository = userRepository;
        this.exerciseRepository = exerciseRepository;
        this.notificationService = notificationService;
    }

    @Override
    public List<Routine> findAll() {
        return routineRepository.findAll();
    }

    @Override
    public Routine findById(Long id) {
        return routineRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Rutina no encontrada con id: " + id));
    }

    @Override
    @Transactional
    public Routine save(Routine routine) {
        routine.setCreationDate(LocalDateTime.now());
        
        // Obtener usuario autenticado
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado: " + email));
        routine.setUser(user);

        // Si se añadieron ejercicios (WorkoutRoutine) manualmente antes de guardar
        if (routine.getWorkoutRoutines() != null) {
            routine.getWorkoutRoutines().forEach(wr -> wr.setRoutine(routine));
        }

        Routine saved = routineRepository.save(routine);
        notificationService.createNotification(user, "Se ha creado una nueva rutina: " + routine.getName());
        return saved;
    }

    @Override
    @Transactional
    public Routine update(Long id, Routine routineDetails) {
        Routine routine = findById(id);
        
        routine.setName(routineDetails.getName());
        routine.setDescription(routineDetails.getDescription());
        routine.setIsPredefined(routineDetails.getIsPredefined());

        // Nota: La gestión fina de WorkoutRoutine se haría idealmente en el controlador o una capa de orquestación
        // si se requiere lógica compleja de sincronización de colecciones.
        
        return routineRepository.save(routine);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Routine routine = findById(id);
        routineRepository.delete(routine);
    }

    @Override
    @Transactional
    public void addExercise(Long routineId, Long exerciseId, Integer repetitions, Integer sets, Integer timeGoal) {
        Routine routine = findById(routineId);
        com.icesi.tallerJPA.entity.Exercise exercise = exerciseRepository.findById(exerciseId)
                .orElseThrow(() -> new ResourceNotFoundException("Ejercicio no encontrado: " + exerciseId));

        WorkoutRoutine wr = new WorkoutRoutine();
        wr.setId(new com.icesi.tallerJPA.entity.keys.WorkoutRoutineId(exerciseId, routineId));
        wr.setRoutine(routine);
        wr.setExercise(exercise);
        wr.setRepetitions(repetitions);
        wr.setSets(sets);
        wr.setTimeGoal(timeGoal);

        routine.getWorkoutRoutines().add(wr);
        routineRepository.save(routine);
    }

    @Override
    @Transactional
    public void updateExerciseParams(Long routineId, Long exerciseId, Integer repetitions, Integer sets, Integer timeGoal) {
        Routine routine = findById(routineId);
        WorkoutRoutine wr = routine.getWorkoutRoutines().stream()
                .filter(item -> item.getId().getExerciseId().equals(exerciseId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("El ejercicio no pertenece a esta rutina"));

        if (repetitions != null) wr.setRepetitions(repetitions);
        if (sets != null) wr.setSets(sets);
        if (timeGoal != null) wr.setTimeGoal(timeGoal);

        routineRepository.save(routine);
    }

    @Override
    @Transactional
    public void removeExercise(Long routineId, Long exerciseId) {
        Routine routine = findById(routineId);
        routine.getWorkoutRoutines().removeIf(wr -> wr.getId().getExerciseId().equals(exerciseId));
        routineRepository.save(routine);
    }
}
