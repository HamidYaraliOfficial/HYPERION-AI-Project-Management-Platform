package com.hyperion.team

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface TeamRepository : JpaRepository<Team, UUID> {
    fun findAllByWorkspaceId(workspaceId: UUID): List<Team>
}

interface TeamMemberRepository : JpaRepository<TeamMember, UUID> {
    fun findAllByTeamId(teamId: UUID): List<TeamMember>
}
