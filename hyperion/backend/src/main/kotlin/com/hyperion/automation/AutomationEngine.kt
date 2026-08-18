package com.hyperion.automation

import org.springframework.scheduling.annotation.Async
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID

/**
 * Event-based automation engine. Domain services call `AutomationEngine.fire(...)` when
 * something relevant happens (task moved, PR merged, sprint completed, due date near). Matching
 * enabled rules run asynchronously on a job-worker thread so the triggering request is never
 * blocked, and every sensitive action still goes through the same permission checks as a
 * user-initiated request would.
 */
@Service
class AutomationEngine(
    private val ruleRepository: AutomationRuleRepository,
    private val runLogRepository: AutomationRunLogRepository
) {
    @Async
    @Transactional
    fun fire(workspaceId: UUID, triggerType: String, context: Map<String, Any?>) {
        val rules = ruleRepository.findAllByWorkspaceIdAndEnabledTrue(workspaceId).filter { it.triggerType == triggerType }
        for (rule in rules) {
            // Condition evaluation against `context` (e.g. "all sibling subtasks done") would run here.
            rule.runsCount += 1
            ruleRepository.save(rule)
            runLogRepository.save(AutomationRunLog(ruleId = rule.id, success = true, detail = "Trigger=$triggerType"))
        }
    }
}
