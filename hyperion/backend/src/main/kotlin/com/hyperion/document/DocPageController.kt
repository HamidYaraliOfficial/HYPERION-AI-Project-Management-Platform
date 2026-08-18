package com.hyperion.document

import com.hyperion.common.ApiResponse
import com.hyperion.common.NotFoundException
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/v1/documents")
class DocPageController(
    private val repository: DocPageRepository,
    private val versionRepository: DocPageVersionRepository
) {
    @GetMapping
    fun list(@RequestParam workspaceId: UUID) = ApiResponse.ok(repository.findAllByWorkspaceId(workspaceId))

    @GetMapping("/{id}")
    fun get(@PathVariable id: UUID) = ApiResponse.ok(repository.findById(id).orElseThrow { NotFoundException("Document not found") })

    @PostMapping
    fun create(@RequestBody page: DocPage) = ApiResponse.ok(repository.save(page))

    @PutMapping("/{id}")
    fun update(@PathVariable id: UUID, @RequestBody page: DocPage): ApiResponse<DocPage> {
        val existing = repository.findById(id).orElseThrow { NotFoundException("Document not found") }
        // Snapshot the previous version before overwriting (Notion-style version history).
        versionRepository.save(DocPageVersion(pageId = existing.id, authorId = existing.authorId, blocksJson = existing.blocksJson))
        existing.title = page.title
        existing.icon = page.icon
        existing.blocksJson = page.blocksJson
        existing.favorite = page.favorite
        return ApiResponse.ok(repository.save(existing))
    }

    @GetMapping("/{id}/versions")
    fun versions(@PathVariable id: UUID) = ApiResponse.ok(versionRepository.findAllByPageIdOrderByCreatedAtDesc(id))
}
