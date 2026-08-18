package com.hyperion.activity

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.util.UUID

@Entity
@Table(name = "activity_log", indexes = [Index(columnList = "workspace_id"), Index(columnList = "entity_type, entity_id")])
class ActivityEntry(
    @Column(name = "workspace_id", nullable = false)
    var workspaceId: UUID,

    @Column(name = "actor_id", nullable = false)
    var actorId: UUID,

    @Column(nullable = false)
    var verb: String,

    @Column(name = "entity_type", nullable = false)
    var entityType: String,

    @Column(name = "entity_id", nullable = false)
    var entityId: UUID,

    @Column(nullable = false)
    var summary: String
) : BaseEntity()
