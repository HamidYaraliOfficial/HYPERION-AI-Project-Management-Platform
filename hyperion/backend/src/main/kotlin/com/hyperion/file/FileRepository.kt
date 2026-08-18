package com.hyperion.file

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface FileAttachmentRepository : JpaRepository<FileAttachment, UUID> {
    fun findAllByEntityTypeAndEntityId(entityType: String, entityId: UUID): List<FileAttachment>
}
