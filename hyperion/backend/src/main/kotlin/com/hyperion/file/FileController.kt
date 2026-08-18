package com.hyperion.file

import com.hyperion.common.ApiResponse
import org.springframework.beans.factory.annotation.Value
import org.springframework.web.bind.annotation.*
import org.springframework.web.multipart.MultipartFile
import java.util.UUID

private val ALLOWED_MIME_TYPES = setOf(
    "image/png", "image/jpeg", "image/gif", "image/webp", "application/pdf",
    "text/plain", "text/csv", "application/zip",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
)
private const val MAX_SIZE_BYTES = 50L * 1024 * 1024

@RestController
@RequestMapping("/api/v1/files")
class FileController(
    private val repository: FileAttachmentRepository,
    @Value("\${hyperion.storage.provider}") private val storageProvider: String
) {

    @PostMapping(consumes = ["multipart/form-data"])
    fun upload(
        @RequestParam file: MultipartFile,
        @RequestParam entityType: String,
        @RequestParam entityId: UUID,
        @RequestParam workspaceId: UUID,
        @RequestParam uploadedBy: UUID
    ): ApiResponse<Any> {
        if (file.size > MAX_SIZE_BYTES) return ApiResponse.fail("FILE_TOO_LARGE", "Files must be under 50MB")
        if (file.contentType !in ALLOWED_MIME_TYPES) return ApiResponse.fail("UNSUPPORTED_TYPE", "File type not allowed")

        // Real implementation streams `file` to the configured object storage (S3/GCS/Azure Blob/local)
        // using `storageProvider`, then stores the resulting key below.
        val storageKey = "workspaces/$workspaceId/$entityType/$entityId/${UUID.randomUUID()}-${file.originalFilename}"

        val attachment = repository.save(
            FileAttachment(
                workspaceId = workspaceId, uploadedBy = uploadedBy, entityType = entityType, entityId = entityId,
                fileName = file.originalFilename ?: "file", mimeType = file.contentType ?: "application/octet-stream",
                sizeBytes = file.size, storageKey = storageKey
            )
        )
        return ApiResponse.ok(attachment)
    }

    @GetMapping
    fun list(@RequestParam entityType: String, @RequestParam entityId: UUID) =
        ApiResponse.ok(repository.findAllByEntityTypeAndEntityId(entityType, entityId))
}
