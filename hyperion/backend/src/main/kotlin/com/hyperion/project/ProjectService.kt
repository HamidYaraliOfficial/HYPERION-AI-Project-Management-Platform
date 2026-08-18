package com.hyperion.project

import com.hyperion.common.ConflictException
import com.hyperion.common.NotFoundException
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID

@Service
class ProjectService(private val repository: ProjectRepository) {

    fun listByWorkspace(workspaceId: UUID): List<ProjectResponse> =
        repository.findAllByWorkspaceId(workspaceId).map { ProjectResponse.from(it) }

    fun get(id: UUID): ProjectResponse =
        ProjectResponse.from(repository.findById(id).orElseThrow { NotFoundException("Project not found") })

    @Transactional
    fun create(request: CreateProjectRequest): ProjectResponse {
        if (repository.existsByKey(request.key.uppercase())) {
            throw ConflictException("Project key '${request.key}' is already in use")
        }
        val project = Project(
            workspaceId = request.workspaceId,
            name = request.name,
            key = request.key.uppercase(),
            description = request.description ?: "",
            icon = request.icon ?: "📁",
            color = request.color ?: "#0078d4",
            priority = request.priority,
            startDate = request.startDate,
            dueDate = request.dueDate
        )
        return ProjectResponse.from(repository.save(project))
    }

    @Transactional
    fun update(id: UUID, request: UpdateProjectRequest): ProjectResponse {
        val project = repository.findById(id).orElseThrow { NotFoundException("Project not found") }
        request.name?.let { project.name = it }
        request.description?.let { project.description = it }
        request.status?.let { project.status = it }
        request.priority?.let { project.priority = it }
        request.startDate?.let { project.startDate = it }
        request.dueDate?.let { project.dueDate = it }
        return ProjectResponse.from(repository.save(project))
    }

    @Transactional
    fun archive(id: UUID): ProjectResponse {
        val project = repository.findById(id).orElseThrow { NotFoundException("Project not found") }
        project.status = ProjectStatus.ARCHIVED
        return ProjectResponse.from(repository.save(project))
    }

    @Transactional
    fun duplicate(id: UUID): ProjectResponse {
        val source = repository.findById(id).orElseThrow { NotFoundException("Project not found") }
        var newKey = "${source.key}2"
        var suffix = 2
        while (repository.existsByKey(newKey)) { suffix++; newKey = "${source.key}$suffix" }
        val copy = Project(
            workspaceId = source.workspaceId,
            name = "${source.name} (copy)",
            key = newKey,
            description = source.description,
            icon = source.icon,
            color = source.color,
            priority = source.priority
        )
        return ProjectResponse.from(repository.save(copy))
    }

    @Transactional
    fun delete(id: UUID) {
        if (!repository.existsById(id)) throw NotFoundException("Project not found")
        repository.deleteById(id)
    }
}
