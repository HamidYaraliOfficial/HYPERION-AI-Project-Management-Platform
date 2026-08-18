package com.hyperion.sprint

import com.hyperion.common.ConflictException
import com.hyperion.common.NotFoundException
import com.hyperion.task.TaskRepository
import com.hyperion.task.TaskStatus
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDate
import java.util.UUID

data class SprintMetrics(val velocity: Int, val completionRate: Int, val totalTasks: Int, val doneTasks: Int)

@Service
class SprintService(
    private val repository: SprintRepository,
    private val taskRepository: TaskRepository
) {
    fun listByProject(projectId: UUID): List<Sprint> = repository.findAllByProjectId(projectId)

    fun get(id: UUID): Sprint = repository.findById(id).orElseThrow { NotFoundException("Sprint not found") }

    @Transactional
    fun create(projectId: UUID, name: String, goal: String, startDate: LocalDate, endDate: LocalDate): Sprint =
        repository.save(Sprint(projectId = projectId, name = name, goal = goal, startDate = startDate, endDate = endDate))

    @Transactional
    fun start(id: UUID): Sprint {
        val sprint = get(id)
        val alreadyActive = repository.findAllByProjectId(sprint.projectId).any { it.status == SprintStatus.ACTIVE }
        if (alreadyActive) throw ConflictException("Another sprint is already active for this project")
        sprint.status = SprintStatus.ACTIVE
        return repository.save(sprint)
    }

    @Transactional
    fun complete(id: UUID): Sprint {
        val sprint = get(id)
        sprint.status = SprintStatus.COMPLETED
        return repository.save(sprint)
    }

    fun metrics(id: UUID): SprintMetrics {
        val tasks = taskRepository.findAllBySprintId(id)
        val done = tasks.filter { it.status == TaskStatus.DONE }
        val velocity = done.sumOf { it.estimatePoints ?: 0 }
        val rate = if (tasks.isEmpty()) 0 else (done.size * 100) / tasks.size
        return SprintMetrics(velocity, rate, tasks.size, done.size)
    }
}
