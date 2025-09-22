package com.onepass.backend.domain.invitation;

import com.onepass.backend.domain.user.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "redemption_log")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RedemptionLog {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "invitation_id", nullable = false)
    private Invitation invitation;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "validator_id")
    private User validator;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private RedemptionResult result;
    
    @Column(name = "ip", length = 64)
    private String ip;
    
    @Column(name = "device_id", length = 64)
    private String deviceId;
    
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }
}
