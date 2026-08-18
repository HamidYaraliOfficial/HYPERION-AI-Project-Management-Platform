package com.hyperion.auth

import com.hyperion.common.ConflictException
import com.hyperion.common.NotFoundException
import com.hyperion.user.User
import com.hyperion.user.UserRepository
import org.junit.jupiter.api.Assertions.*
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder
import java.util.Optional
import java.util.UUID

class AuthServiceTest {

    private lateinit var userRepository: UserRepository
    private lateinit var jwtService: JwtService
    private lateinit var authService: AuthService
    private val encoder = BCryptPasswordEncoder()

    @BeforeEach
    fun setUp() {
        userRepository = mock()
        jwtService = mock()
        authService = AuthService(userRepository, encoder, jwtService)
        whenever(jwtService.generateAccessToken(any(), any())).thenReturn("access-token")
        whenever(jwtService.generateRefreshToken(any())).thenReturn("refresh-token")
    }

    @Test
    fun `register creates a new user and returns tokens`() {
        whenever(userRepository.existsByEmail("ava@hyperion.dev")).thenReturn(false)
        whenever(userRepository.save(any<User>())).thenAnswer { it.arguments[0] }

        val response = authService.register(RegisterRequest("ava@hyperion.dev", "password123", "Ava Rahimi"))

        assertEquals("access-token", response.accessToken)
        assertEquals("ava@hyperion.dev", response.email)
        verify(userRepository).save(any<User>())
    }

    @Test
    fun `register rejects a duplicate email`() {
        whenever(userRepository.existsByEmail("ava@hyperion.dev")).thenReturn(true)

        assertThrows(ConflictException::class.java) {
            authService.register(RegisterRequest("ava@hyperion.dev", "password123", "Ava Rahimi"))
        }
    }

    @Test
    fun `login fails with an unknown email`() {
        whenever(userRepository.findByEmail("nobody@hyperion.dev")).thenReturn(Optional.empty())

        assertThrows(NotFoundException::class.java) {
            authService.login(LoginRequest("nobody@hyperion.dev", "whatever"))
        }
    }

    @Test
    fun `login succeeds with correct password`() {
        val user = User(email = "ava@hyperion.dev", passwordHash = encoder.encode("password123"), name = "Ava Rahimi")
        whenever(userRepository.findByEmail("ava@hyperion.dev")).thenReturn(Optional.of(user))

        val response = authService.login(LoginRequest("ava@hyperion.dev", "password123"))

        assertEquals("ava@hyperion.dev", response.email)
    }
}
