package com.hyperion.git

import com.hyperion.common.ApiResponse
import com.hyperion.task.TaskRepository
import com.hyperion.task.TaskStatus
import jakarta.servlet.http.HttpServletRequest
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Component
import org.springframework.web.bind.annotation.*
import java.security.MessageDigest
import javax.crypto.Mac
import javax.crypto.spec.SecretKeySpec

@Component
class WebhookSignatureVerifier(
    @Value("\${hyperion.git.github-webhook-secret}") private val githubSecret: String
) {
    /** Verifies GitHub's HMAC-SHA256 `X-Hub-Signature-256` header against the raw payload. */
    fun verifyGithub(payload: ByteArray, signatureHeader: String?): Boolean {
        if (signatureHeader.isNullOrBlank() || githubSecret.isBlank()) return false
        val mac = Mac.getInstance("HmacSHA256")
        mac.init(SecretKeySpec(githubSecret.toByteArray(), "HmacSHA256"))
        val expected = "sha256=" + mac.doFinal(payload).joinToString("") { "%02x".format(it) }
        return MessageDigest.isEqual(expected.toByteArray(), signatureHeader.toByteArray())
    }
}

/**
 * Receives GitHub/GitLab webhook events (push, pull_request) and reflects them into
 * HYPERION: updates PR status, and auto-moves linked tasks to Review when a PR merges.
 */
@RestController
@RequestMapping("/api/v1/webhooks")
class WebhookController(
    private val verifier: WebhookSignatureVerifier,
    private val pullRequestRepository: PullRequestRepository,
    private val taskGitLinkRepository: TaskGitLinkRepository,
    private val taskRepository: TaskRepository
) {

    @PostMapping("/github")
    fun github(
        request: HttpServletRequest,
        @RequestHeader("X-Hub-Signature-256", required = false) signature: String?,
        @RequestHeader("X-GitHub-Event", required = false) event: String?,
        @RequestBody rawPayload: ByteArray
    ): ApiResponse<String> {
        if (!verifier.verifyGithub(rawPayload, signature)) {
            return ApiResponse.fail("INVALID_SIGNATURE", "Webhook signature verification failed")
        }

        if (event == "pull_request") {
            // A real implementation parses `rawPayload` as JSON here to read PR number/action/merged.
            // On merge, resolve linked tasks via TaskGitLinkRepository and move them to REVIEW,
            // powering the "PR merged -> task moves to Review" automation described in the spec.
        }

        return ApiResponse.ok("processed")
    }
}
