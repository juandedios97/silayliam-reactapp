package com.silayliam.portal.user;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import org.springframework.security.crypto.password.PasswordEncoder;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;
    private String lastName;
    private String username;
    private String phone;
    private String dni;
    private String email;
    @SuppressWarnings("unused")
    private String passwordHash;
    @Enumerated(EnumType.STRING)
    private Role role = Role.USER;

    protected User() {
    }

    public User(String firstName, String lastName, String username, String phone,
                String dni, String email, String passwordHash) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.username = username;
        this.phone = phone;
        this.dni = dni;
        this.email = email;
        this.passwordHash = passwordHash;
    }

    public Long getId() { return id; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getUsername() { return username; }
    public String getPhone() { return phone; }
    public String getDni() { return dni; }
    public String getEmail() { return email; }
    public Role getRole() { return role == null ? Role.USER : role; }

    public boolean passwordMatches(String rawPassword, PasswordEncoder passwordEncoder) {
        return passwordEncoder.matches(rawPassword, passwordHash);
    }
}
