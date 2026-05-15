package com.up.api.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record QuoteRequest(
    @NotBlank @Size(max = 120) String name,
    @Email @NotBlank @Size(max = 180) String email,
    @NotBlank @Size(max = 40) String phone,
    @NotBlank @Size(max = 120) String company,
    @NotBlank @Size(max = 120) String material,
    @NotBlank @Size(max = 2000) String details) {}
