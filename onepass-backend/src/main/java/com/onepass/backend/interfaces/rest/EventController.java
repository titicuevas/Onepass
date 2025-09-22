package com.onepass.backend.interfaces.rest;

import com.onepass.backend.application.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/admin/events")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class EventController {
    
    private final EventService eventService;
    
    @PostMapping
    public ResponseEntity<EventService.EventDto> createEvent(
            @Valid @RequestBody EventService.CreateEventRequest request,
            Authentication authentication) {
        try {
            String userEmail = authentication.getName();
            EventService.EventDto event = eventService.createEvent(request, userEmail);
            return ResponseEntity.ok(event);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping
    public ResponseEntity<List<EventService.EventDto>> getEvents(Authentication authentication) {
        try {
            String userEmail = authentication.getName();
            List<EventService.EventDto> events = eventService.getEventsByUser(userEmail);
            return ResponseEntity.ok(events);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<EventService.EventDto> getEvent(
            @PathVariable Long id,
            Authentication authentication) {
        try {
            String userEmail = authentication.getName();
            EventService.EventDto event = eventService.getEventById(id, userEmail);
            return ResponseEntity.ok(event);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/active")
    public ResponseEntity<List<EventService.EventDto>> getActiveEvents() {
        try {
            List<EventService.EventDto> events = eventService.getActiveEvents();
            return ResponseEntity.ok(events);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
