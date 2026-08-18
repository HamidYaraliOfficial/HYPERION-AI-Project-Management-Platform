package com.hyperion.project

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface ProjectRepository : JpaRepository<Project, UUID> {
    fun findAllByWorkspaceId(workspaceId: UUID): List<Project>
    fun existsByKey(key: String): Boolean
}

interface ProjectMemberRepository : JpaRepository<ProjectMember, UUID> {
    fun findAllByProjectId(projectId: UUID): List<ProjectMember>
}
