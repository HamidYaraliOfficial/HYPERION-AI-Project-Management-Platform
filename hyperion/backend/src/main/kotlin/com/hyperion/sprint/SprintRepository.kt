package com.hyperion.sprint

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface SprintRepository : JpaRepository<Sprint, UUID> {
    fun findAllByProjectId(projectId: UUID): List<Sprint>
}
