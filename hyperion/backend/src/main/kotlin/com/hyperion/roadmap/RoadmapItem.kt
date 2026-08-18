package com.hyperion.roadmap

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.time.LocalDate
import java.util.UUID

enum class RoadmapStatus { PLANNED, IN_PROGRESS, AT_RISK, DONE }

@Entity
@Table(name = "roadmap_items")
class RoadmapItem(
    @Column(name = "project_id", nullable = false)
    var projectId: UUID,

    @Column(nullable = false)
    var title: String,

    @Column(nullable = false)
    var startDate: LocalDate,

    @Column(nullable = false)
    var endDate: LocalDate,

    @Column(nullable = false)
    var progress: Int = 0,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var status: RoadmapStatus = RoadmapStatus.PLANNED
) : BaseEntity()

@Entity
@Table(name = "milestones")
class Milestone(
    @Column(name = "project_id", nullable = false)
    var projectId: UUID,

    @Column(nullable = false)
    var name: String,

    @Column(nullable = false)
    var version: String,

    @Column(nullable = false)
    var dueDate: LocalDate,

    @Column(nullable = false)
    var status: String = "PLANNED"
) : BaseEntity()
