package com.icesi.tallerJPA.repository;

import com.icesi.tallerJPA.entity.Routine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoutineRepository extends JpaRepository<Routine, Long> {
    List<Routine> findByUserId(Integer userId);
    List<Routine> findByIsPredefinedTrue();
}
