package com.silayliam.portal.order;

import java.util.Map;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/orders")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"}, allowCredentials = "true")
@SuppressWarnings("null")
public class AdminOrderController {
    private final OrderRepository orderRepository;

    public AdminOrderController(OrderRepository orderRepository) { this.orderRepository = orderRepository; }

    @GetMapping
    public ResponseEntity<?> all(HttpSession session) {
        if (!isAdmin(session)) return forbidden();
        return ResponseEntity.ok(orderRepository.findAllByOrderByCreatedAtDesc());
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody StatusRequest request, HttpSession session) {
        if (!isAdmin(session)) return forbidden();
        return orderRepository.findById(id).map(order -> { order.setStatus(request.status()); return ResponseEntity.ok(orderRepository.save(order)); }).orElseGet(() -> ResponseEntity.notFound().build());
    }

    private boolean isAdmin(HttpSession session) { return "ADMIN".equals(session.getAttribute("role")); }
    private ResponseEntity<Map<String, String>> forbidden() { return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "Se requieren permisos de administrador.")); }
    record StatusRequest(OrderStatus status) { }
}
