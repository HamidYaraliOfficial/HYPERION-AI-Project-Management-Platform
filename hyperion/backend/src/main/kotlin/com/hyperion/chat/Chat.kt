package com.hyperion.chat

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.util.UUID

@Entity
@Table(name = "chat_channels")
class ChatChannel(
    @Column(name = "workspace_id", nullable = false)
    var workspaceId: UUID,

    @Column(nullable = false)
    var name: String,

    @Column(nullable = false)
    var isPrivate: Boolean = false,

    var topic: String = ""
) : BaseEntity()

@Entity
@Table(name = "chat_messages", indexes = [Index(columnList = "channel_id")])
class ChatMessage(
    @Column(name = "channel_id", nullable = false)
    var channelId: UUID,

    @Column(name = "author_id", nullable = false)
    var authorId: UUID,

    @Column(columnDefinition = "text", nullable = false)
    var body: String,

    @Column(name = "thread_parent_id")
    var threadParentId: UUID? = null,

    @Column(nullable = false)
    var pinned: Boolean = false
) : BaseEntity()

@Entity
@Table(name = "chat_reactions")
class ChatReaction(
    @Column(name = "message_id", nullable = false)
    var messageId: UUID,

    @Column(name = "user_id", nullable = false)
    var userId: UUID,

    @Column(nullable = false)
    var emoji: String
) : BaseEntity()
