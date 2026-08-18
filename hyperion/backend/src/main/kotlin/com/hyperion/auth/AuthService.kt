package com.hyperion.auth

import com.hyperion.common.ConflictException
import com.hyperion.common.ForbiddenException
import com.hyperion.common.NotFoundException
import com.hyperion.user.User
import com.hyperion.user.UserRepository
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
class AuthService(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder,
    private val jwtService: JwtService
) {

    @Transactional
    fun register(request: RegisterRequest): AuthResponse {
        if (userRepository.existsByEmail(request.email)) {
            throw ConflictException("An account with this email already exists")
        }
        val user = User(
            email = request.email,
            passwordHash = passwordEncoder.encode(request.password),
            name = request.name
        )
        userRepository.save(user)
        return issueTokens(user)
    }

    fun login(request: LoginRequest): AuthResponse {
        val user = userRepository.findByEmail(request.email)
            .orElseThrow { NotFoundException("Invalid email or password") }

        if (!passwordEncoder.matches(request.password, user.passwordHash)) {
            throw NotFoundException("Invalid email or password")
        }

        if (user.twoFactorEnabled && request.twoFactorCode.isNullOrBlank()) {
            throw ForbiddenException("Two-factor code required")
        }
        // Two-factor code verification (e.g. TOTP) would be validated here against user.twoFactorSecret.

        return issueTokens(user)
    }

    fun refresh(request: RefreshRequest): AuthResponse {
        if (!jwtService.isValid(request.refreshToken)) throw ForbiddenException("Invalid refresh token")
        val claims = jwtService.parseClaims(request.refreshToken)
        if (claims["type"] != "refresh") throw ForbiddenException("Invalid token type")
        val user = userRepository.findById(jwtService.extractUserId(request.refreshToken))
            .orElseThrow { NotFoundException("User not found") }
        return issueTokens(user)
    }

    private fun issueTokens(user: User): AuthResponse = AuthResponse(
        accessToken = jwtService.generateAccessToken(user.id, user.email),
        refreshToken = jwtService.generateRefreshToken(user.id),
        userId = user.id.toString(),
        name = user.name,
        email = user.email
    )
}
