package com.onepass.backend.application.service;

import com.onepass.backend.domain.user.User;
import com.onepass.backend.infrastructure.repository.UserRepository;
import com.onepass.backend.infrastructure.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    
    public AuthResponse authenticate(AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        
        String jwtToken = jwtService.generateToken(user);
        
        Map<String, Object> extraClaims = new HashMap<>();
        extraClaims.put("userId", user.getId());
        extraClaims.put("role", user.getRole().name());
        extraClaims.put("name", user.getName());
        
        String token = jwtService.generateToken(extraClaims, user);
        
        return AuthResponse.builder()
                .token(token)
                .user(UserDto.from(user))
                .build();
    }
    
    public static class AuthRequest {
        private String email;
        private String password;
        
        // Constructors, getters y setters
        public AuthRequest() {}
        
        public AuthRequest(String email, String password) {
            this.email = email;
            this.password = password;
        }
        
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }
    
    public static class AuthResponse {
        private String token;
        private UserDto user;
        
        // Constructors, getters y setters
        public AuthResponse() {}
        
        public static AuthResponseBuilder builder() {
            return new AuthResponseBuilder();
        }
        
        public String getToken() { return token; }
        public void setToken(String token) { this.token = token; }
        public UserDto getUser() { return user; }
        public void setUser(UserDto user) { this.user = user; }
        
        public static class AuthResponseBuilder {
            private String token;
            private UserDto user;
            
            public AuthResponseBuilder token(String token) {
                this.token = token;
                return this;
            }
            
            public AuthResponseBuilder user(UserDto user) {
                this.user = user;
                return this;
            }
            
            public AuthResponse build() {
                AuthResponse response = new AuthResponse();
                response.token = this.token;
                response.user = this.user;
                return response;
            }
        }
    }
    
    public static class UserDto {
        private Long id;
        private String name;
        private String email;
        private String role;
        
        // Constructors, getters y setters
        public UserDto() {}
        
        public UserDto(Long id, String name, String email, String role) {
            this.id = id;
            this.name = name;
            this.email = email;
            this.role = role;
        }
        
        public static UserDto from(User user) {
            return new UserDto(
                    user.getId(),
                    user.getName(),
                    user.getEmail(),
                    user.getRole().name()
            );
        }
        
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
    }
}
