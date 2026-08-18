package com.hyperion.organization

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface OrganizationRepository : JpaRepository<Organization, UUID>

interface OrganizationMemberRepository : JpaRepository<OrganizationMember, UUID> {
    fun findAllByOrganizationId(organizationId: UUID): List<OrganizationMember>
    fun findAllByUserId(userId: UUID): List<OrganizationMember>
}
