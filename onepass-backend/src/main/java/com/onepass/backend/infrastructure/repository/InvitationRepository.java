package com.onepass.backend.infrastructure.repository;

import com.onepass.backend.domain.event.Event;
import com.onepass.backend.domain.invitation.Invitation;
import com.onepass.backend.domain.invitation.InvitationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InvitationRepository extends JpaRepository<Invitation, Long> {
    
    Optional<Invitation> findByInviteCode(String inviteCode);
    
    List<Invitation> findByEvent(Event event);
    
    List<Invitation> findByEventAndStatus(Event event, InvitationStatus status);
    
    @Query("SELECT i FROM Invitation i WHERE i.event = :event ORDER BY i.createdAt DESC")
    List<Invitation> findByEventOrderByCreatedAtDesc(@Param("event") Event event);
    
    @Query("SELECT COUNT(i) FROM Invitation i WHERE i.event = :event AND i.status = 'REDEEMED'")
    long countRedeemedByEvent(@Param("event") Event event);
    
    boolean existsByInviteCode(String inviteCode);
}
