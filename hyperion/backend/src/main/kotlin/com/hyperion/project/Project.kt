package com.hyperion.project

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.time.LocalDate
import java.util.UUID

enum class ProjectStatus { ACTIVE, PLANNING, ON_HOLD, ARCHIVED }
enum class Priority { URGENT, HIGH, MEDIUM, LOW }

@Entity
@Table(name = "projects", indexes = [Index(columnList = "workspace_id")])
class Project(
    @Column(name = "workspace_id", nullable = false)
    var workspaceId: UUID,

    @Column(nullable = false)
    var name: String,

    @Column(nullable = false, unique = true, length = 10)
    var key: String,

    @Column(columnDefinition = "text")
    var description: String = "",

    @Column(nullable = false)
    var icon: String = "📁",

    @Column(nullable = false)
    var color: String = "#0078d4",

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var status: ProjectStatus = ProjectStatus.PLANNING,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var priority: Priority = Priority.MEDIUM,

    var startDate: LocalDate? = null,
    var dueDate: LocalDate? = null
) : BaseEntity()

@Entity
@Table(name = "project_members", uniqueConstraints = [UniqueConstraint(columnNames = ["project_id", "user_id"])])
class ProjectMember(
    @Column(name = "project_id", nullable = false)
    var projectId: UUID,

    @Column(name = "user_id", nullable = false)
    var userId: UUID
) : BaseEntity()
