package com.onepass.backend.domain.invitation;

import com.onepass.backend.domain.event.Event;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "invitation")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Invitation {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "event_id", nullable = false)
    private Event event;
    
    @Column(name = "invite_code", nullable = false, unique = true, length = 80)
    private String inviteCode;
    
    @Column(name = "guest_name", length = 120)
    private String guestName;
    
    @Column(name = "guest_email", length = 180)
    private String guestEmail;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private InvitationStatus status = InvitationStatus.CREATED;
    
    @Column(name = "sent_at")
    private LocalDateTime sentAt;
    
    @Column(name = "redeemed_at")
    private LocalDateTime redeemedAt;
    
    @Column(name = "revoked_at")
    private LocalDateTime revokedAt;
    
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @OneToMany(mappedBy = "invitation", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @Builder.Default
    private List<RedemptionLog> redemptionLogs = new ArrayList<>();
    
    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (inviteCode == null) {
            inviteCode = generateInviteCode();
        }
    }
    
    private String generateInviteCode() {
        return UUID.randomUUID().toString().replace("-", "");
    }
    
    public void markAsSent() {
        if (this.status == InvitationStatus.CREATED) {
            this.status = InvitationStatus.SENT;
            this.sentAt = LocalDateTime.now();
        }
    }
    
    public void markAsRedeemed() {
        if (this.status == InvitationStatus.SENT) {
            this.status = InvitationStatus.REDEEMED;
            this.redeemedAt = LocalDateTime.now();
        }
    }
    
    public void markAsRevoked() {
        if (this.status != InvitationStatus.REDEEMED) {
            this.status = InvitationStatus.REVOKED;
            this.revokedAt = LocalDateTime.now();
        }
    }
    
    public boolean isRedeemable() {
        return this.status == InvitationStatus.SENT && 
               this.event.isActive() && 
               !isExpired();
    }
    
    public boolean isExpired() {
        return this.event.getEndAt().isBefore(LocalDateTime.now());
    }
    
    public String getQrCodeUrl(String baseUrl) {
        return baseUrl + "/invitation/" + inviteCode;
    }
}
