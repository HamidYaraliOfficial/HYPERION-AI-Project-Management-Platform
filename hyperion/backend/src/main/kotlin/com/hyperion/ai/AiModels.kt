package com.hyperion.ai

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.util.UUID

@Entity
@Table(name = "ai_sessions")
class AiSession(
    @Column(name = "user_id", nullable = false)
    var userId: UUID,

    @Column(name = "workspace_id", nullable = false)
    var workspaceId: UUID,

    @Column(nullable = false)
    var title: String = "New conversation"
) : BaseEntity()

@Entity
@Table(name = "ai_messages")
class AiMessage(
    @Column(name = "session_id", nullable = false)
    var sessionId: UUID,

    @Column(nullable = false)
    var role: String, // user | assistant

    @Column(columnDefinition = "text", nullable = false)
    var content: String,

    /** JSON-encoded proposed side-effecting action, shown to the user for approval before execution. */
    @Column(columnDefinition = "jsonb")
    var actionPreviewJson: String? = null,

    var actionConfirmed: Boolean? = null
) : BaseEntity()

/** A chunk of workspace content (task, doc, comment...) embedded for retrieval-augmented answers. */
@Entity
@Table(name = "ai_knowledge_chunks")
class AiKnowledgeChunk(
    @Column(name = "workspace_id", nullable = false)
    var workspaceId: UUID,

    @Column(nullable = false)
    var sourceType: String, // TASK | DOCUMENT | MESSAGE | PROJECT

    @Column(name = "source_id", nullable = false)
    var sourceId: UUID,

    @Column(columnDefinition = "text", nullable = false)
    var content: String,

    /** pgvector column added via migration; mapped here as a raw column for portability. */
    @Column(columnDefinition = "vector(1536)")
    var embedding: String? = null
) : BaseEntity()
