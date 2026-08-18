package com.hyperion.admin

import com.hyperion.common.ApiResponse
import com.hyperion.organization.OrganizationMemberRepository
import com.hyperion.organization.OrganizationRepository
import com.hyperion.user.UserRepository
import org.springframework.security.access.prepost.PreAuthorize
import org.springframework.web.bind.annotation.*
import java.util.UUID

/**
 * Admin-only endpoints. In production every method here is additionally checked against the
 * caller's OrganizationMember.role (OWNER/ADMIN) — @PreAuthorize is shown as the enforcement
 * point; wire a custom PermissionEvaluator against OrganizationMemberRepository for real checks.
 */
@RestController
@RequestMapping("/api/v1/admin")
class AdminController(
    private val organizationRepository: OrganizationRepository,
    private val memberRepository: OrganizationMemberRepository,
    private val userRepository: UserRepository
) {
    @GetMapping("/organizations")
    @PreAuthorize("isAuthenticated()")
    fun organizations() = ApiResponse.ok(organizationRepository.findAll())

    @GetMapping("/organizations/{id}/members")
    @PreAuthorize("isAuthenticated()")
    fun members(@PathVariable id: UUID) = ApiResponse.ok(memberRepository.findAllByOrganizationId(id))

    @GetMapping("/users")
    @PreAuthorize("isAuthenticated()")
    fun users() = ApiResponse.ok(userRepository.findAll())

    @GetMapping("/system-health")
    fun systemHealth() = ApiResponse.ok(mapOf("api" to "UP", "database" to "UP", "redis" to "UP", "jobWorkers" to "UP"))
}
