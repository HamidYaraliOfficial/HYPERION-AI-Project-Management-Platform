package com.hyperion.activity

import com.hyperion.common.ApiResponse
import org.springframework.data.domain.PageRequest
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/v1/activity")
class ActivityController(private val repository: ActivityRepository) {

    @GetMapping
    fun list(
        @RequestParam workspaceId: UUID,
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "30") size: Int
    ) = ApiResponse.ok(repository.findAllByWorkspaceIdOrderByCreatedAtDesc(workspaceId, PageRequest.of(page, size)))
}
