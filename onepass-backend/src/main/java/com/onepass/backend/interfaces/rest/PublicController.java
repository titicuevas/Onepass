package com.onepass.backend.interfaces.rest;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PublicController {
    
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("OnePass API is running!");
    }
    
    @GetMapping("/invitation/{inviteCode}")
    public ResponseEntity<InvitationInfo> getInvitationInfo(@PathVariable String inviteCode) {
        // TODO: Implementar lógica para obtener información de invitación
        return ResponseEntity.ok(new InvitationInfo(inviteCode, "Evento de prueba", "Lugar de prueba"));
    }
    
    public static class InvitationInfo {
        private String inviteCode;
        private String eventName;
        private String eventLocation;
        
        public InvitationInfo(String inviteCode, String eventName, String eventLocation) {
            this.inviteCode = inviteCode;
            this.eventName = eventName;
            this.eventLocation = eventLocation;
        }
        
        // Getters
        public String getInviteCode() { return inviteCode; }
        public String getEventName() { return eventName; }
        public String getEventLocation() { return eventLocation; }
    }
}
