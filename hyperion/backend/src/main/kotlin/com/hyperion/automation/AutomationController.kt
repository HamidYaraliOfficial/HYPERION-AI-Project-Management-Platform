package com.hyperion.automation

import com.hyperion.common.ApiResponse
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/v1/automation")
class AutomationController(private val repository: AutomationRuleRepository) {

    @GetMapping("/rules")
    fun list(@RequestParam workspaceId: UUID) = ApiResponse.ok(repository.findAllByWorkspaceId(workspaceId))

    @PostMapping("/rules")
    fun create(@RequestBody rule: AutomationRule) = ApiResponse.ok(repository.save(rule))

    @PostMapping("/rules/{id}/toggle")
    fun toggle(@PathVariable id: UUID): ApiResponse<AutomationRule> {
        val rule = repository.findById(id).orElseThrow()
        rule.enabled = !rule.enabled
        return ApiResponse.ok(repository.save(rule))
    }
}
