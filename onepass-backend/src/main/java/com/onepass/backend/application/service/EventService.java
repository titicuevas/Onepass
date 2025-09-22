package com.onepass.backend.application.service;

import com.onepass.backend.domain.event.Event;
import com.onepass.backend.domain.user.User;
import com.onepass.backend.infrastructure.repository.EventRepository;
import com.onepass.backend.infrastructure.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class EventService {
    
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    
    public EventDto createEvent(CreateEventRequest request, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        
        Event event = Event.builder()
                .name(request.getName())
                .location(request.getLocation())
                .startAt(request.getStartAt())
                .endAt(request.getEndAt())
                .capacity(request.getCapacity())
                .createdBy(user)
                .build();
        
        Event savedEvent = eventRepository.save(event);
        return EventDto.from(savedEvent);
    }
    
    public List<EventDto> getEventsByUser(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        
        return eventRepository.findByCreatedByOrderByStartAtDesc(user)
                .stream()
                .map(EventDto::from)
                .collect(Collectors.toList());
    }
    
    public List<EventDto> getActiveEvents() {
        return eventRepository.findActiveEvents(LocalDateTime.now())
                .stream()
                .map(EventDto::from)
                .collect(Collectors.toList());
    }
    
    public EventDto getEventById(Long id, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Evento no encontrado"));
        
        // Verificar que el usuario tenga acceso al evento
        if (!event.getCreatedBy().getId().equals(user.getId()) && !user.isAdmin()) {
            throw new RuntimeException("No tienes permisos para ver este evento");
        }
        
        return EventDto.from(event);
    }
    
    public static class CreateEventRequest {
        private String name;
        private String location;
        private LocalDateTime startAt;
        private LocalDateTime endAt;
        private Integer capacity;
        
        // Constructors, getters y setters
        public CreateEventRequest() {}
        
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }
        public LocalDateTime getStartAt() { return startAt; }
        public void setStartAt(LocalDateTime startAt) { this.startAt = startAt; }
        public LocalDateTime getEndAt() { return endAt; }
        public void setEndAt(LocalDateTime endAt) { this.endAt = endAt; }
        public Integer getCapacity() { return capacity; }
        public void setCapacity(Integer capacity) { this.capacity = capacity; }
    }
    
    public static class EventDto {
        private Long id;
        private String name;
        private String location;
        private LocalDateTime startAt;
        private LocalDateTime endAt;
        private Integer capacity;
        private String createdByName;
        private LocalDateTime createdAt;
        private boolean active;
        private int usedCapacity;
        private int availableCapacity;
        
        // Constructors, getters y setters
        public EventDto() {}
        
        public static EventDto from(Event event) {
            EventDto dto = new EventDto();
            dto.id = event.getId();
            dto.name = event.getName();
            dto.location = event.getLocation();
            dto.startAt = event.getStartAt();
            dto.endAt = event.getEndAt();
            dto.capacity = event.getCapacity();
            dto.createdByName = event.getCreatedBy().getName();
            dto.createdAt = event.getCreatedAt();
            dto.active = event.isActive();
            dto.usedCapacity = event.getUsedCapacity();
            dto.availableCapacity = event.getAvailableCapacity();
            return dto;
        }
        
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }
        public LocalDateTime getStartAt() { return startAt; }
        public void setStartAt(LocalDateTime startAt) { this.startAt = startAt; }
        public LocalDateTime getEndAt() { return endAt; }
        public void setEndAt(LocalDateTime endAt) { this.endAt = endAt; }
        public Integer getCapacity() { return capacity; }
        public void setCapacity(Integer capacity) { this.capacity = capacity; }
        public String getCreatedByName() { return createdByName; }
        public void setCreatedByName(String createdByName) { this.createdByName = createdByName; }
        public LocalDateTime getCreatedAt() { return createdAt; }
        public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
        public boolean isActive() { return active; }
        public void setActive(boolean active) { this.active = active; }
        public int getUsedCapacity() { return usedCapacity; }
        public void setUsedCapacity(int usedCapacity) { this.usedCapacity = usedCapacity; }
        public int getAvailableCapacity() { return availableCapacity; }
        public void setAvailableCapacity(int availableCapacity) { this.availableCapacity = availableCapacity; }
    }
}
