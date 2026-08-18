package com.hyperion.automation

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.util.UUID

@Entity
@Table(name = "automation_rules")
class AutomationRule(
    @Column(name = "workspace_id", nullable = false)
    var workspaceId: UUID,

    @Column(nullable = false)
    var name: String,

    @Column(nullable = false)
    var enabled: Boolean = true,

    @Column(nullable = false)
    var triggerType: String, // TASK_STATUS_CHANGED | DUE_SOON | PR_MERGED | SPRINT_COMPLETED ...

    @Column(columnDefinition = "jsonb", nullable = false)
    var conditionJson: String = "{}",

    @Column(columnDefinition = "jsonb", nullable = false)
    var actionJson: String = "{}",

    @Column(nullable = false)
    var runsCount: Long = 0
) : BaseEntity()

@Entity
@Table(name = "automation_run_logs")
class AutomationRunLog(
    @Column(name = "rule_id", nullable = false)
    var ruleId: UUID,

    @Column(nullable = false)
    var success: Boolean,

    @Column(columnDefinition = "text")
    var detail: String = ""
) : BaseEntity()
