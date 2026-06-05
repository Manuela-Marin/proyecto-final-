package com.icesi.tallerJPA.repository;

import com.icesi.tallerJPA.entity.Assignation;
import com.icesi.tallerJPA.entity.keys.AssignationId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AsignationRepository extends JpaRepository<Assignation, AssignationId> {
    List<Assignation> findByUserId(Integer userId);
    List<Assignation> findByCoachId(Integer coachId);
}
