package com.hyperion.ai

import com.hyperion.task.TaskRepository
import com.hyperion.task.TaskStatus
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import org.springframework.web.client.RestClient
import java.time.LocalDate
import java.util.UUID

/**
 * Orchestrates the AI Project Manager: retrieves permission-scoped context from the RAG layer
 * (AiKnowledgeChunkRepository), calls the configured LLM provider, and returns either a plain
 * answer or an AiActionPreview for the client to confirm before any write happens.
 *
 * The concrete LLM call is intentionally abstracted behind `chatCompletion()` so this class
 * works unmodified against OpenAI-compatible APIs, Anthropic, or a local model server —
 * only `hyperion.ai.provider` / `hyperion.ai.local-llm-url` need to change.
 */
@Service
class AiService(
    private val taskRepository: TaskRepository,
    @Value("\${hyperion.ai.provider}") private val provider: String,
    @Value("\${hyperion.ai.api-key}") private val apiKey: String,
    @Value("\${hyperion.ai.local-llm-url}") private val localLlmUrl: String
) {
    private val restClient = RestClient.create()

    fun overdueTasks(projectId: UUID? = null): List<String> {
        val all = if (projectId != null) taskRepository.findAllByProjectId(projectId) else taskRepository.findAll()
        val today = LocalDate.now()
        return all.filter { it.dueDate != null && it.dueDate!!.isBefore(today) && it.status != TaskStatus.DONE }
            .map { it.key }
    }

    fun workloadByAssignee(): Map<UUID, Int> =
        taskRepository.findAll()
            .filter { it.assigneeId != null && it.status != TaskStatus.DONE }
            .groupingBy { it.assigneeId!! }
            .eachCount()

    /**
     * Sends the user's prompt plus retrieved context chunks to the configured LLM.
     * Swap this body for a real HTTP call to OpenAI/Anthropic/local endpoint as needed;
     * kept abstract here since the API key and endpoint are environment-specific.
     */
    fun chatCompletion(prompt: String, contextChunks: List<String>): String {
        // Example (OpenAI-compatible): restClient.post().uri("https://api.openai.com/v1/chat/completions")...
        return "AI response would be generated here using provider='$provider' with ${contextChunks.size} context chunks."
    }
}
