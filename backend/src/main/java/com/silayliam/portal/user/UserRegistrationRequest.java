package com.silayliam.portal.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UserRegistrationRequest(
        @NotBlank @Size(max = 80) String firstName,
        @NotBlank @Size(max = 80) String lastName,
        @NotBlank @Size(min = 3, max = 40) String username,
        @NotBlank @Size(max = 30) String phone,
        @NotBlank @Size(max = 30) String dni,
        @NotBlank @Email @Size(max = 160) String email,
        @NotBlank @Size(min = 8, max = 100) String password,
        @NotBlank String repeatPassword) {
}
