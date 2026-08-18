package com.hyperion.chat

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface ChatChannelRepository : JpaRepository<ChatChannel, UUID> {
    fun findAllByWorkspaceId(workspaceId: UUID): List<ChatChannel>
}

interface ChatMessageRepository : JpaRepository<ChatMessage, UUID> {
    fun findAllByChannelIdOrderByCreatedAtAsc(channelId: UUID): List<ChatMessage>
}

interface ChatReactionRepository : JpaRepository<ChatReaction, UUID> {
    fun findAllByMessageId(messageId: UUID): List<ChatReaction>
}
