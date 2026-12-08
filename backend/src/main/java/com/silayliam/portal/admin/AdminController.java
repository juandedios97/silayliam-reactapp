package com.silayliam.portal.admin;

import java.util.Map;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"}, allowCredentials = "true")
public class AdminController {
    @GetMapping("/summary")
    public ResponseEntity<?> summary(HttpSession session) {
        if (!"ADMIN".equals(session.getAttribute("role"))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "Se requieren permisos de administrador."));
        }
        return ResponseEntity.ok(Map.of(
                "username", session.getAttribute("username"),
                "message", "Acceso administrativo autorizado."));
    }
}
