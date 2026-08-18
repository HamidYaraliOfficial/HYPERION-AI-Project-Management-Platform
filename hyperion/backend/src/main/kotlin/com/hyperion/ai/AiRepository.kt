package com.hyperion.ai

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface AiSessionRepository : JpaRepository<AiSession, UUID> {
    fun findAllByUserId(userId: UUID): List<AiSession>
}

interface AiMessageRepository : JpaRepository<AiMessage, UUID> {
    fun findAllBySessionIdOrderByCreatedAtAsc(sessionId: UUID): List<AiMessage>
}

interface AiKnowledgeChunkRepository : JpaRepository<AiKnowledgeChunk, UUID> {
    fun findAllByWorkspaceIdAndSourceTypeAndSourceId(workspaceId: UUID, sourceType: String, sourceId: UUID): List<AiKnowledgeChunk>
}
