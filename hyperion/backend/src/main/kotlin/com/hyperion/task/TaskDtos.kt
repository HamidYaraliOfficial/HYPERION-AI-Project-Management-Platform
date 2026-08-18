package com.hyperion.task

import com.hyperion.project.Priority
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.NotNull
import java.time.LocalDate
import java.util.UUID

data class CreateTaskRequest(
    @field:NotNull val projectId: UUID,
    @field:NotBlank val title: String,
    val description: String? = null,
    val priority: Priority = Priority.MEDIUM,
    val assigneeId: UUID? = null,
    @field:NotNull val reporterId: UUID,
    val sprintId: UUID? = null,
    val parentId: UUID? = null,
    val startDate: LocalDate? = null,
    val dueDate: LocalDate? = null,
    val estimatePoints: Int? = null
)

data class UpdateTaskRequest(
    val title: String? = null,
    val description: String? = null,
    val status: TaskStatus? = null,
    val priority: Priority? = null,
    val assigneeId: UUID? = null,
    val sprintId: UUID? = null,
    val startDate: LocalDate? = null,
    val dueDate: LocalDate? = null,
    val estimatePoints: Int? = null,
    val actualHours: Double? = null
)

data class TaskResponse(
    val id: UUID,
    val projectId: UUID,
    val key: String,
    val title: String,
    val description: String,
    val status: TaskStatus,
    val priority: Priority,
    val assigneeId: UUID?,
    val reporterId: UUID,
    val sprintId: UUID?,
    val parentId: UUID?,
    val startDate: LocalDate?,
    val dueDate: LocalDate?,
    val estimatePoints: Int?,
    val actualHours: Double
) {
    companion object {
        fun from(t: Task) = TaskResponse(
            t.id, t.projectId, t.key, t.title, t.description, t.status, t.priority,
            t.assigneeId, t.reporterId, t.sprintId, t.parentId, t.startDate, t.dueDate, t.estimatePoints, t.actualHours
        )
    }
}
