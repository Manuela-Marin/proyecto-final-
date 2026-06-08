package com.icesi.tallerJPA.service.impl;

import com.icesi.tallerJPA.entity.Progress;
import com.icesi.tallerJPA.repository.ProgressRepository;
import com.icesi.tallerJPA.service.ProgressService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProgressServiceImpl implements ProgressService {

    private final ProgressRepository progressRepository;

    public ProgressServiceImpl(ProgressRepository progressRepository) {
        this.progressRepository = progressRepository;
    }

    @Override
    public List<Progress> findAll(Integer userId) {
        if (userId != null) {
            return progressRepository.findByUserIdOrderByDateDesc(userId);
        }
        return progressRepository.findAll();
    }
}
