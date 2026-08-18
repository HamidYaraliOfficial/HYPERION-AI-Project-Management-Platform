package com.hyperion.team

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.util.UUID

@Entity
@Table(name = "teams")
class Team(
    @Column(name = "workspace_id", nullable = false)
    var workspaceId: UUID,

    @Column(nullable = false)
    var name: String
) : BaseEntity()

@Entity
@Table(name = "team_members", uniqueConstraints = [UniqueConstraint(columnNames = ["team_id", "user_id"])])
class TeamMember(
    @Column(name = "team_id", nullable = false)
    var teamId: UUID,

    @Column(name = "user_id", nullable = false)
    var userId: UUID
) : BaseEntity()
