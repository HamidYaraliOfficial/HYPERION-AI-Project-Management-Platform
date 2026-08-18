package com.hyperion.roadmap

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface RoadmapItemRepository : JpaRepository<RoadmapItem, UUID> {
    fun findAllByProjectId(projectId: UUID): List<RoadmapItem>
}

interface MilestoneRepository : JpaRepository<Milestone, UUID> {
    fun findAllByProjectId(projectId: UUID): List<Milestone>
}
