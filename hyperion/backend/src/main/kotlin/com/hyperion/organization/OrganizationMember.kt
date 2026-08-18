package com.hyperion.organization

import com.hyperion.common.BaseEntity
import com.hyperion.user.Role
import jakarta.persistence.*
import java.util.UUID

/** Multi-tenant membership: a user's role within a specific organization. */
@Entity
@Table(
    name = "organization_members",
    uniqueConstraints = [UniqueConstraint(columnNames = ["organization_id", "user_id"])]
)
class OrganizationMember(
    @Column(name = "organization_id", nullable = false)
    var organizationId: UUID,

    @Column(name = "user_id", nullable = false)
    var userId: UUID,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var role: Role = Role.MEMBER
) : BaseEntity()
