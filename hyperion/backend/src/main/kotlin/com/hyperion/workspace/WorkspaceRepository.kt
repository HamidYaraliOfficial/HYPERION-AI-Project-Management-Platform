package com.hyperion.workspace

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface WorkspaceRepository : JpaRepository<Workspace, UUID> {
    fun findAllByOrganizationId(organizationId: UUID): List<Workspace>
}
