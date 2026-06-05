package com.icesi.tallerJPA.repository;

import com.icesi.tallerJPA.entity.Progress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProgressRepository extends JpaRepository<Progress, Long> {
    List<Progress> findByUserId(Integer userId);
    List<Progress> findByRoutineId(Long routineId);
    List<Progress> findByUserIdOrderByDateDesc(Integer userId);
}
