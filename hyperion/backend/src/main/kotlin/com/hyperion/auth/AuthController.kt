package com.hyperion.auth

import com.hyperion.common.ApiResponse
import jakarta.validation.Valid
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/v1/auth")
class AuthController(private val authService: AuthService) {

    @PostMapping("/register")
    fun register(@Valid @RequestBody request: RegisterRequest) =
        ApiResponse.ok(authService.register(request))

    @PostMapping("/login")
    fun login(@Valid @RequestBody request: LoginRequest) =
        ApiResponse.ok(authService.login(request))

    @PostMapping("/refresh")
    fun refresh(@Valid @RequestBody request: RefreshRequest) =
        ApiResponse.ok(authService.refresh(request))

    @PostMapping("/logout")
    fun logout(): ApiResponse<Unit> {
        // Refresh token revocation would be handled here (e.g. deny-list in Redis).
        return ApiResponse.ok(Unit)
    }
}
