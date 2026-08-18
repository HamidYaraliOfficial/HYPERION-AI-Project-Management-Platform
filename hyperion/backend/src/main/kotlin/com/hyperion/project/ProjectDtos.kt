package com.hyperion.project

import jakarta.validation.constraints.NotBlank
import java.time.LocalDate
import java.util.UUID

data class CreateProjectRequest(
    @field:NotBlank val name: String,
    @field:NotBlank val key: String,
    val description: String? = null,
    val icon: String? = null,
    val color: String? = null,
    val priority: Priority = Priority.MEDIUM,
    val startDate: LocalDate? = null,
    val dueDate: LocalDate? = null,
    val workspaceId: UUID
)

data class UpdateProjectRequest(
    val name: String? = null,
    val description: String? = null,
    val status: ProjectStatus? = null,
    val priority: Priority? = null,
    val startDate: LocalDate? = null,
    val dueDate: LocalDate? = null
)

data class ProjectResponse(
    val id: UUID,
    val workspaceId: UUID,
    val name: String,
    val key: String,
    val description: String,
    val icon: String,
    val color: String,
    val status: ProjectStatus,
    val priority: Priority,
    val startDate: LocalDate?,
    val dueDate: LocalDate?
) {
    companion object {
        fun from(p: Project) = ProjectResponse(p.id, p.workspaceId, p.name, p.key, p.description, p.icon, p.color, p.status, p.priority, p.startDate, p.dueDate)
    }
}
