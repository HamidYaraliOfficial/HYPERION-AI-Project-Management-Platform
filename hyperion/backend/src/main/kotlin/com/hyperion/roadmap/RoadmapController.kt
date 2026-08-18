package com.hyperion.roadmap

import com.hyperion.common.ApiResponse
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/v1/roadmap")
class RoadmapController(
    private val roadmapRepository: RoadmapItemRepository,
    private val milestoneRepository: MilestoneRepository
) {
    @GetMapping
    fun list(@RequestParam projectId: UUID) = ApiResponse.ok(roadmapRepository.findAllByProjectId(projectId))

    @PostMapping
    fun create(@RequestBody item: RoadmapItem) = ApiResponse.ok(roadmapRepository.save(item))

    @GetMapping("/milestones")
    fun milestones(@RequestParam projectId: UUID) = ApiResponse.ok(milestoneRepository.findAllByProjectId(projectId))

    @PostMapping("/milestones")
    fun createMilestone(@RequestBody milestone: Milestone) = ApiResponse.ok(milestoneRepository.save(milestone))
}
