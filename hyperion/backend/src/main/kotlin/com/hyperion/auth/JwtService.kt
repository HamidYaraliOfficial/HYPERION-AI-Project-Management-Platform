package com.hyperion.auth

import io.jsonwebtoken.Claims
import io.jsonwebtoken.Jwts
import io.jsonwebtoken.SignatureAlgorithm
import io.jsonwebtoken.security.Keys
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import java.time.Instant
import java.util.Date
import java.util.UUID

@Service
class JwtService(
    @Value("\${hyperion.jwt.secret}") secret: String,
    @Value("\${hyperion.jwt.access-token-ttl-minutes}") private val accessTtlMinutes: Long,
    @Value("\${hyperion.jwt.refresh-token-ttl-days}") private val refreshTtlDays: Long
) {
    private val key = Keys.hmacShaKeyFor(secret.toByteArray().copyOf(32))

    fun generateAccessToken(userId: UUID, email: String): String =
        Jwts.builder()
            .subject(userId.toString())
            .claim("email", email)
            .claim("type", "access")
            .issuedAt(Date.from(Instant.now()))
            .expiration(Date.from(Instant.now().plusSeconds(accessTtlMinutes * 60)))
            .signWith(key, SignatureAlgorithm.HS256)
            .compact()

    fun generateRefreshToken(userId: UUID): String =
        Jwts.builder()
            .subject(userId.toString())
            .claim("type", "refresh")
            .issuedAt(Date.from(Instant.now()))
            .expiration(Date.from(Instant.now().plusSeconds(refreshTtlDays * 24 * 3600)))
            .signWith(key, SignatureAlgorithm.HS256)
            .compact()

    fun parseClaims(token: String): Claims =
        Jwts.parser().verifyWith(key).build().parseSignedClaims(token).payload

    fun extractUserId(token: String): UUID = UUID.fromString(parseClaims(token).subject)

    fun isValid(token: String): Boolean = try { parseClaims(token); true } catch (e: Exception) { false }
}
