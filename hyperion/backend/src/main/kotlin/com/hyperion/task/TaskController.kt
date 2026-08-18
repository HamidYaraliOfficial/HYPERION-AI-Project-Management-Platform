package com.hyperion.task

import com.hyperion.common.ApiResponse
import jakarta.validation.Valid
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/v1/tasks")
class TaskController(private val service: TaskService) {

    @GetMapping
    fun list(
        @RequestParam(required = false) projectId: UUID?,
        @RequestParam(required = false) sprintId: UUID?,
        @RequestParam(required = false) assigneeId: UUID?
    ) = ApiResponse.ok(
        when {
            projectId != null -> service.listByProject(projectId)
            sprintId != null -> service.listBySprint(sprintId)
            assigneeId != null -> service.listByAssignee(assigneeId)
            else -> emptyList()
        }
    )

    @GetMapping("/{id}")
    fun get(@PathVariable id: UUID) = ApiResponse.ok(service.get(id))

    @PostMapping
    fun create(@Valid @RequestBody request: CreateTaskRequest) = ApiResponse.ok(service.create(request))

    @PatchMapping("/{id}")
    fun update(@PathVariable id: UUID, @RequestBody request: UpdateTaskRequest) = ApiResponse.ok(service.update(id, request))

    @PostMapping("/{id}/dependencies/{dependsOnId}")
    fun addDependency(@PathVariable id: UUID, @PathVariable dependsOnId: UUID): ApiResponse<Unit> {
        service.addDependency(id, dependsOnId)
        return ApiResponse.ok(Unit)
    }

    @GetMapping("/{id}/blocked")
    fun blocked(@PathVariable id: UUID) = ApiResponse.ok(service.findBlockedTasks(id))

    @DeleteMapping("/{id}")
    fun delete(@PathVariable id: UUID): ApiResponse<Unit> { service.delete(id); return ApiResponse.ok(Unit) }
}
