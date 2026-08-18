package com.hyperion.workspace

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.util.UUID

@Entity
@Table(name = "workspaces")
class Workspace(
    @Column(name = "organization_id", nullable = false)
    var organizationId: UUID,

    @Column(nullable = false)
    var name: String,

    @Column(nullable = false)
    var icon: String = "🪐"
) : BaseEntity()
