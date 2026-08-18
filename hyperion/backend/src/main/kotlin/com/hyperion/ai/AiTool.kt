package com.hyperion.ai

/**
 * Tool-based, permission-aware AI actions. Every tool that has a side effect (creating a task,
 * changing priority/assignee, creating a sprint, changing a deadline) must go through
 * `preview()` first; `execute()` only runs after the caller has confirmed the preview and the
 * requesting user's permissions have been checked by the caller.
 */
interface AiTool {
    val name: String
    fun preview(args: Map<String, Any?>): AiActionPreview
    fun execute(args: Map<String, Any?>): Any
}

data class AiActionPreview(val label: String, val description: String, val payload: Map<String, Any?>)
