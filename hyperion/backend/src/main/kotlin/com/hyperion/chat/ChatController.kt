package com.hyperion.chat

import com.hyperion.common.ApiResponse
import org.springframework.messaging.handler.annotation.DestinationVariable
import org.springframework.messaging.handler.annotation.MessageMapping
import org.springframework.messaging.simp.SimpMessagingTemplate
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/v1/chat")
class ChatController(
    private val channelRepository: ChatChannelRepository,
    private val messageRepository: ChatMessageRepository,
    private val messagingTemplate: SimpMessagingTemplate
) {
    @GetMapping("/channels")
    fun channels(@RequestParam workspaceId: UUID) = ApiResponse.ok(channelRepository.findAllByWorkspaceId(workspaceId))

    @PostMapping("/channels")
    fun createChannel(@RequestBody channel: ChatChannel) = ApiResponse.ok(channelRepository.save(channel))

    @GetMapping("/channels/{channelId}/messages")
    fun messages(@PathVariable channelId: UUID) = ApiResponse.ok(messageRepository.findAllByChannelIdOrderByCreatedAtAsc(channelId))

    @PostMapping("/channels/{channelId}/messages")
    fun sendMessage(@PathVariable channelId: UUID, @RequestBody message: ChatMessage): ApiResponse<ChatMessage> {
        message.channelId = channelId
        val saved = messageRepository.save(message)
        // Real-time fan-out to everyone subscribed to this channel's topic over STOMP/WebSocket.
        messagingTemplate.convertAndSend("/topic/channels/$channelId", saved)
        return ApiResponse.ok(saved)
    }

    /** Clients publish typing events to /app/channels/{channelId}/typing */
    @MessageMapping("/channels/{channelId}/typing")
    fun typing(@DestinationVariable channelId: String, userId: String) {
        messagingTemplate.convertAndSend("/topic/channels/$channelId/typing", userId)
    }
}
