package com.hyperion.automation

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface AutomationRuleRepository : JpaRepository<AutomationRule, UUID> {
    fun findAllByWorkspaceId(workspaceId: UUID): List<AutomationRule>
    fun findAllByWorkspaceIdAndEnabledTrue(workspaceId: UUID): List<AutomationRule>
}

interface AutomationRunLogRepository : JpaRepository<AutomationRunLog, UUID> {
    fun findAllByRuleId(ruleId: UUID): List<AutomationRunLog>
}
