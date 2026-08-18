package com.hyperion.sprint

import com.hyperion.common.ApiResponse
import org.springframework.format.annotation.DateTimeFormat
import org.springframework.web.bind.annotation.*
import java.time.LocalDate
import java.util.UUID

data class CreateSprintRequest(val projectId: UUID, val name: String, val goal: String, val startDate: LocalDate, val endDate: LocalDate)

@RestController
@RequestMapping("/api/v1/sprints")
class SprintController(private val service: SprintService) {

    @GetMapping
    fun list(@RequestParam projectId: UUID) = ApiResponse.ok(service.listByProject(projectId))

    @GetMapping("/{id}")
    fun get(@PathVariable id: UUID) = ApiResponse.ok(service.get(id))

    @GetMapping("/{id}/metrics")
    fun metrics(@PathVariable id: UUID) = ApiResponse.ok(service.metrics(id))

    @PostMapping
    fun create(@RequestBody request: CreateSprintRequest) =
        ApiResponse.ok(service.create(request.projectId, request.name, request.goal, request.startDate, request.endDate))

    @PostMapping("/{id}/start")
    fun start(@PathVariable id: UUID) = ApiResponse.ok(service.start(id))

    @PostMapping("/{id}/complete")
    fun complete(@PathVariable id: UUID) = ApiResponse.ok(service.complete(id))
}
