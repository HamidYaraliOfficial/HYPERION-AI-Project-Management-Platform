package com.hyperion.task

import com.hyperion.common.BaseEntity
import com.hyperion.project.Priority
import jakarta.persistence.*
import java.time.Instant
import java.time.LocalDate
import java.util.UUID

enum class TaskStatus { BACKLOG, TODO, IN_PROGRESS, REVIEW, TESTING, DONE }

@Entity
@Table(name = "tasks", indexes = [Index(columnList = "project_id"), Index(columnList = "sprint_id"), Index(columnList = "assignee_id")])
class Task(
    @Column(name = "project_id", nullable = false)
    var projectId: UUID,

    @Column(nullable = false, unique = true, length = 20)
    var key: String,

    @Column(nullable = false)
    var title: String,

    @Column(columnDefinition = "text")
    var description: String = "",

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var status: TaskStatus = TaskStatus.BACKLOG,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var priority: Priority = Priority.MEDIUM,

    @Column(name = "sprint_id")
    var sprintId: UUID? = null,

    @Column(name = "parent_id")
    var parentId: UUID? = null,

    @Column(name = "assignee_id")
    var assigneeId: UUID? = null,

    @Column(name = "reporter_id", nullable = false)
    var reporterId: UUID,

    @Column(name = "milestone_id")
    var milestoneId: UUID? = null,

    var startDate: LocalDate? = null,
    var dueDate: LocalDate? = null,
    var estimatePoints: Int? = null,
    var actualHours: Double = 0.0
) : BaseEntity()

@Entity
@Table(name = "task_dependencies")
class TaskDependency(
    @Column(name = "task_id", nullable = false)
    var taskId: UUID,

    @Column(name = "depends_on_task_id", nullable = false)
    var dependsOnTaskId: UUID
) : BaseEntity()

@Entity
@Table(name = "task_comments")
class TaskComment(
    @Column(name = "task_id", nullable = false)
    var taskId: UUID,

    @Column(name = "author_id", nullable = false)
    var authorId: UUID,

    @Column(columnDefinition = "text", nullable = false)
    var body: String
) : BaseEntity()

@Entity
@Table(name = "task_checklist_items")
class TaskChecklistItem(
    @Column(name = "task_id", nullable = false)
    var taskId: UUID,

    @Column(nullable = false)
    var text: String,

    @Column(nullable = false)
    var done: Boolean = false
) : BaseEntity()
