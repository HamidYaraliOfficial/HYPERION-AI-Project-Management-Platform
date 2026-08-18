package com.hyperion.organization

import com.hyperion.common.BaseEntity
import jakarta.persistence.*

enum class Plan { FREE, TEAM, BUSINESS, ENTERPRISE }

@Entity
@Table(name = "organizations", indexes = [Index(columnList = "slug", unique = true)])
class Organization(
    @Column(nullable = false)
    var name: String,

    @Column(nullable = false, unique = true)
    var slug: String,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var plan: Plan = Plan.FREE
) : BaseEntity()
