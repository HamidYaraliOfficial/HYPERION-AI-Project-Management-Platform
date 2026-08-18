package com.hyperion.file

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.util.UUID

@Entity
@Table(name = "file_attachments")
class FileAttachment(
    @Column(name = "workspace_id", nullable = false)
    var workspaceId: UUID,

    @Column(name = "uploaded_by", nullable = false)
    var uploadedBy: UUID,

    @Column(name = "entity_type", nullable = false)
    var entityType: String, // TASK | DOCUMENT | MESSAGE | PROJECT

    @Column(name = "entity_id", nullable = false)
    var entityId: UUID,

    @Column(nullable = false)
    var fileName: String,

    @Column(nullable = false)
    var mimeType: String,

    @Column(nullable = false)
    var sizeBytes: Long,

    @Column(nullable = false)
    var storageKey: String
) : BaseEntity()
