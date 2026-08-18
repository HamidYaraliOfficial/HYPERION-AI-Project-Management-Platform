package com.hyperion.ai

import com.hyperion.common.ApiResponse
import org.springframework.web.bind.annotation.*
import java.util.UUID

data class AskRequest(val prompt: String, val projectId: UUID? = null)

@RestController
@RequestMapping("/api/v1/ai")
class AiController(private val aiService: AiService) {

    @PostMapping("/ask")
    fun ask(@RequestBody request: AskRequest): ApiResponse<Map<String, Any>> {
        val overdue = aiService.overdueTasks(request.projectId)
        val answer = if (request.prompt.contains("deadline", ignoreCase = true) || request.prompt.contains("overdue", ignoreCase = true)) {
            if (overdue.isEmpty()) "Nothing is overdue right now." else "These tasks are overdue: ${overdue.joinToString(", ")}"
        } else {
            aiService.chatCompletion(request.prompt, emptyList())
        }
        return ApiResponse.ok(mapOf("answer" to answer))
    }

    @GetMapping("/workload")
    fun workload() = ApiResponse.ok(aiService.workloadByAssignee())
}
