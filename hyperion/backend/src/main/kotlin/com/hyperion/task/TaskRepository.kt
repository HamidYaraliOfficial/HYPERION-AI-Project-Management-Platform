package com.hyperion.task

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface TaskRepository : JpaRepository<Task, UUID> {
    fun findAllByProjectId(projectId: UUID): List<Task>
    fun findAllBySprintId(sprintId: UUID): List<Task>
    fun findAllByAssigneeId(assigneeId: UUID): List<Task>
    fun findAllByParentId(parentId: UUID): List<Task>
}

interface TaskDependencyRepository : JpaRepository<TaskDependency, UUID> {
    fun findAllByTaskId(taskId: UUID): List<TaskDependency>
}

interface TaskCommentRepository : JpaRepository<TaskComment, UUID> {
    fun findAllByTaskIdOrderByCreatedAtAsc(taskId: UUID): List<TaskComment>
}

interface TaskChecklistItemRepository : JpaRepository<TaskChecklistItem, UUID> {
    fun findAllByTaskId(taskId: UUID): List<TaskChecklistItem>
}
