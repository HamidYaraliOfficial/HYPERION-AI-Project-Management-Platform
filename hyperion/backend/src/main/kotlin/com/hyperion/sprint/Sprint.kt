package com.hyperion.sprint

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.time.LocalDate
import java.util.UUID

enum class SprintStatus { PLANNED, ACTIVE, COMPLETED }

@Entity
@Table(name = "sprints", indexes = [Index(columnList = "project_id")])
class Sprint(
    @Column(name = "project_id", nullable = false)
    var projectId: UUID,

    @Column(nullable = false)
    var name: String,

    @Column(columnDefinition = "text")
    var goal: String = "",

    @Column(nullable = false)
    var startDate: LocalDate,

    @Column(nullable = false)
    var endDate: LocalDate,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var status: SprintStatus = SprintStatus.PLANNED
) : BaseEntity()
