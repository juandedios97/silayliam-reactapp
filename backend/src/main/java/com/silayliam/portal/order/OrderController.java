package com.silayliam.portal.order;

import java.util.Map;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"}, allowCredentials = "true")
public class OrderController {
    private final OrderRepository orderRepository;

    public OrderController(OrderRepository orderRepository) { this.orderRepository = orderRepository; }

    @GetMapping
    public ResponseEntity<?> mine(HttpSession session) {
        Long userId = (Long) session.getAttribute("userId");
        if (userId == null) return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Debes iniciar sesión."));
        return ResponseEntity.ok(orderRepository.findByUserIdOrderByCreatedAtDesc(userId));
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody OrderRequest request, HttpSession session) {
        Long userId = (Long) session.getAttribute("userId");
        if (userId == null) return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Debes iniciar sesión."));
        if (request.itemSlug() == null || request.itemSlug().isBlank()) return ResponseEntity.badRequest().body(Map.of("message", "El anuncio es obligatorio."));
        return ResponseEntity.status(HttpStatus.CREATED).body(orderRepository.save(new Order(userId, request.itemType(), request.itemSlug(), request.customerMessage())));
    }

    record OrderRequest(String itemType, String itemSlug, String customerMessage) { }
}
