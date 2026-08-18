package com.hyperion.auth

import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size

data class RegisterRequest(
    @field:Email val email: String,
    @field:Size(min = 8, message = "Password must be at least 8 characters") val password: String,
    @field:NotBlank val name: String
)

data class LoginRequest(
    @field:Email val email: String,
    @field:NotBlank val password: String,
    val twoFactorCode: String? = null
)

data class RefreshRequest(@field:NotBlank val refreshToken: String)

data class AuthResponse(
    val accessToken: String,
    val refreshToken: String,
    val userId: String,
    val name: String,
    val email: String
)
