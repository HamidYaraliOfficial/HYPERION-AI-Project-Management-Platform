package com.hyperion.user

import com.hyperion.common.BaseEntity
import jakarta.persistence.*

@Entity
@Table(name = "users", indexes = [Index(columnList = "email", unique = true)])
class User(
    @Column(nullable = false, unique = true)
    var email: String,

    @Column(nullable = false)
    var passwordHash: String,

    @Column(nullable = false)
    var name: String,

    var title: String? = null,

    @Column(nullable = false)
    var avatarColor: String = "#0078d4",

    @Column(nullable = false)
    var emailVerified: Boolean = false,

    @Column(nullable = false)
    var twoFactorEnabled: Boolean = false,

    var twoFactorSecret: String? = null,

    @Column(nullable = false)
    var capacityHoursPerWeek: Int = 40
) : BaseEntity()
