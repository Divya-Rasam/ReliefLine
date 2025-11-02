package com.reliefline.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.reliefline.model.Incident;

@Repository
public interface IncidentRepository extends JpaRepository<Incident, Long> {
}