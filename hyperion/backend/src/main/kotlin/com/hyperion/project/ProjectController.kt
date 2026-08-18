package com.hyperion.project

import com.hyperion.common.ApiResponse
import jakarta.validation.Valid
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/v1/projects")
class ProjectController(private val service: ProjectService) {

    @GetMapping
    fun list(@RequestParam workspaceId: UUID) = ApiResponse.ok(service.listByWorkspace(workspaceId))

    @GetMapping("/{id}")
    fun get(@PathVariable id: UUID) = ApiResponse.ok(service.get(id))

    @PostMapping
    fun create(@Valid @RequestBody request: CreateProjectRequest) = ApiResponse.ok(service.create(request))

    @PatchMapping("/{id}")
    fun update(@PathVariable id: UUID, @RequestBody request: UpdateProjectRequest) = ApiResponse.ok(service.update(id, request))

    @PostMapping("/{id}/archive")
    fun archive(@PathVariable id: UUID) = ApiResponse.ok(service.archive(id))

    @PostMapping("/{id}/duplicate")
    fun duplicate(@PathVariable id: UUID) = ApiResponse.ok(service.duplicate(id))

    @DeleteMapping("/{id}")
    fun delete(@PathVariable id: UUID): ApiResponse<Unit> { service.delete(id); return ApiResponse.ok(Unit) }
}
