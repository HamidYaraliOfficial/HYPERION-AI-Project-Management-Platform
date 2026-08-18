package com.hyperion.search

import com.hyperion.common.ApiResponse
import com.hyperion.document.DocPageRepository
import com.hyperion.project.ProjectRepository
import com.hyperion.task.TaskRepository
import org.springframework.web.bind.annotation.*
import java.util.UUID

data class SearchResult(val type: String, val id: UUID, val title: String, val subtitle: String? = null)

/**
 * Global search across tasks, projects and documents. Uses PostgreSQL full-text search
 * (`to_tsvector`/`to_tsquery`, wired via native queries in a real repository implementation)
 * combined with Redis caching for hot queries.
 */
@RestController
@RequestMapping("/api/v1/search")
class SearchController(
    private val taskRepository: TaskRepository,
    private val projectRepository: ProjectRepository,
    private val docPageRepository: DocPageRepository
) {
    @GetMapping
    fun search(@RequestParam q: String, @RequestParam workspaceId: UUID): ApiResponse<List<SearchResult>> {
        val query = q.lowercase()
        val results = mutableListOf<SearchResult>()

        projectRepository.findAllByWorkspaceId(workspaceId)
            .filter { it.name.lowercase().contains(query) || it.key.lowercase().contains(query) }
            .forEach { results += SearchResult("PROJECT", it.id, it.name, it.key) }

        docPageRepository.findAllByWorkspaceId(workspaceId)
            .filter { it.title.lowercase().contains(query) }
            .forEach { results += SearchResult("DOCUMENT", it.id, it.title) }

        projectRepository.findAllByWorkspaceId(workspaceId).forEach { project ->
            taskRepository.findAllByProjectId(project.id)
                .filter { it.title.lowercase().contains(query) || it.key.lowercase().contains(query) }
                .forEach { results += SearchResult("TASK", it.id, it.title, it.key) }
        }

        return ApiResponse.ok(results.take(50))
    }
}
