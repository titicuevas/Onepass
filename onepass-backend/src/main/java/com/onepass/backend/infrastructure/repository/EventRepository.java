package com.onepass.backend.infrastructure.repository;

import com.onepass.backend.domain.event.Event;
import com.onepass.backend.domain.user.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
    
    List<Event> findByCreatedBy(User user);
    
    @Query("SELECT e FROM Event e WHERE e.createdBy = :user ORDER BY e.startAt DESC")
    List<Event> findByCreatedByOrderByStartAtDesc(@Param("user") User user);
    
    @Query("SELECT e FROM Event e WHERE e.startAt <= :now AND e.endAt >= :now ORDER BY e.startAt ASC")
    List<Event> findActiveEvents(java.time.LocalDateTime now);
}
