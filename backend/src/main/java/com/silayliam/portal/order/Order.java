package com.silayliam.portal.order;

import java.time.LocalDateTime;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long userId;
    private String itemType;
    private String itemSlug;
    private String customerMessage;
    @Enumerated(EnumType.STRING)
    private OrderStatus status = OrderStatus.PENDING;
    private LocalDateTime createdAt;

    protected Order() { }

    public Order(Long userId, String itemType, String itemSlug, String customerMessage) {
        this.userId = userId;
        this.itemType = itemType;
        this.itemSlug = itemSlug;
        this.customerMessage = customerMessage;
        this.status = OrderStatus.PENDING;
    }

    @PrePersist
    void onCreate() { if (createdAt == null) createdAt = LocalDateTime.now(); }

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public String getItemType() { return itemType; }
    public String getItemSlug() { return itemSlug; }
    public String getCustomerMessage() { return customerMessage; }
    public OrderStatus getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setStatus(OrderStatus status) { this.status = status; }
}
