package com.hyperion.task

import com.hyperion.common.NotFoundException
import com.hyperion.project.ProjectRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID

@Service
class TaskService(
    private val repository: TaskRepository,
    private val projectRepository: ProjectRepository,
    private val dependencyRepository: TaskDependencyRepository
) {

    fun listByProject(projectId: UUID): List<TaskResponse> = repository.findAllByProjectId(projectId).map { TaskResponse.from(it) }

    fun listBySprint(sprintId: UUID): List<TaskResponse> = repository.findAllBySprintId(sprintId).map { TaskResponse.from(it) }

    fun listByAssignee(assigneeId: UUID): List<TaskResponse> = repository.findAllByAssigneeId(assigneeId).map { TaskResponse.from(it) }

    fun get(id: UUID): TaskResponse = TaskResponse.from(repository.findById(id).orElseThrow { NotFoundException("Task not found") })

    @Transactional
    fun create(request: CreateTaskRequest): TaskResponse {
        val project = projectRepository.findById(request.projectId).orElseThrow { NotFoundException("Project not found") }
        val nextNumber = repository.findAllByProjectId(project.id).size + 140
        val task = Task(
            projectId = project.id,
            key = "${project.key}-$nextNumber",
            title = request.title,
            description = request.description ?: "",
            priority = request.priority,
            assigneeId = request.assigneeId,
            reporterId = request.reporterId,
            sprintId = request.sprintId,
            parentId = request.parentId,
            startDate = request.startDate,
            dueDate = request.dueDate,
            estimatePoints = request.estimatePoints
        )
        return TaskResponse.from(repository.save(task))
    }

    @Transactional
    fun update(id: UUID, request: UpdateTaskRequest): TaskResponse {
        val task = repository.findById(id).orElseThrow { NotFoundException("Task not found") }
        request.title?.let { task.title = it }
        request.description?.let { task.description = it }
        request.status?.let { task.status = it }
        request.priority?.let { task.priority = it }
        request.assigneeId?.let { task.assigneeId = it }
        request.sprintId?.let { task.sprintId = it }
        request.startDate?.let { task.startDate = it }
        request.dueDate?.let { task.dueDate = it }
        request.estimatePoints?.let { task.estimatePoints = it }
        request.actualHours?.let { task.actualHours = it }
        return TaskResponse.from(repository.save(task))
    }

    /**
     * Dependency Engine: returns tasks blocked by the given task, so callers (e.g. the
     * Automation Engine) can notify assignees when a blocking task's status or due date changes.
     */
    fun findBlockedTasks(taskId: UUID): List<TaskResponse> =
        dependencyRepository.findAll()
            .filter { it.dependsOnTaskId == taskId }
            .mapNotNull { dep -> repository.findById(dep.taskId).orElse(null) }
            .map { TaskResponse.from(it) }

    @Transactional
    fun addDependency(taskId: UUID, dependsOnTaskId: UUID) {
        if (taskId == dependsOnTaskId) throw IllegalArgumentException("A task cannot depend on itself")
        dependencyRepository.save(TaskDependency(taskId = taskId, dependsOnTaskId = dependsOnTaskId))
    }

    @Transactional
    fun delete(id: UUID) {
        if (!repository.existsById(id)) throw NotFoundException("Task not found")
        repository.deleteById(id)
    }
}
