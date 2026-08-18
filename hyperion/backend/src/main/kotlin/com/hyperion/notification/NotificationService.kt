package com.hyperion.notification

import org.springframework.messaging.simp.SimpMessagingTemplate
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID

@Service
class NotificationService(
    private val repository: NotificationRepository,
    private val messagingTemplate: SimpMessagingTemplate
) {
    @Transactional
    fun notify(userId: UUID, type: NotificationType, title: String, body: String, link: String? = null): Notification {
        val notification = repository.save(Notification(userId = userId, type = type, title = title, body = body, link = link))
        // Deliver in real time to the user's private WebSocket queue; the client also polls
        // the REST endpoint below so state stays correct across reconnects and mobile clients.
        messagingTemplate.convertAndSendToUser(userId.toString(), "/queue/notifications", notification)
        return notification
    }

    fun listForUser(userId: UUID): List<Notification> = repository.findAllByUserIdOrderByCreatedAtDesc(userId)

    @Transactional
    fun markRead(id: UUID) {
        repository.findById(id).ifPresent { it.read = true; repository.save(it) }
    }

    @Transactional
    fun markAllRead(userId: UUID) {
        repository.findAllByUserIdAndReadFalse(userId).forEach { it.read = true; repository.save(it) }
    }
}
