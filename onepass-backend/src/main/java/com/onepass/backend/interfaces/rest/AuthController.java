package com.onepass.backend.interfaces.rest;

import com.onepass.backend.application.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {
    
    private final AuthService authService;
    
    @PostMapping("/login")
    public ResponseEntity<AuthService.AuthResponse> login(@Valid @RequestBody AuthService.AuthRequest request) {
        try {
            AuthService.AuthResponse response = authService.authenticate(request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PostMapping("/validate")
    public ResponseEntity<AuthService.UserDto> validateToken(@RequestHeader("Authorization") String token) {
        // El token ya se valida en el filtro JWT
        // Aquí podríamos devolver información adicional del usuario
        return ResponseEntity.ok().build();
    }
}
