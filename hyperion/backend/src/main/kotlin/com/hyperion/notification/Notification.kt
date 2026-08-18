package com.hyperion.notification

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.util.UUID

enum class NotificationType { ASSIGNMENT, MENTION, COMMENT, DEADLINE, SPRINT, GIT, AI }

@Entity
@Table(name = "notifications", indexes = [Index(columnList = "user_id")])
class Notification(
    @Column(name = "user_id", nullable = false)
    var userId: UUID,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var type: NotificationType,

    @Column(nullable = false)
    var title: String,

    @Column(columnDefinition = "text")
    var body: String = "",

    var link: String? = null,

    @Column(nullable = false)
    var read: Boolean = false
) : BaseEntity()
