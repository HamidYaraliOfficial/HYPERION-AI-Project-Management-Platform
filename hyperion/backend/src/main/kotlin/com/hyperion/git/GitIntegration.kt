package com.hyperion.git

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.time.Instant
import java.util.UUID

enum class GitProvider { GITHUB, GITLAB, BITBUCKET }
enum class PullRequestStatus { OPEN, MERGED, DRAFT, CLOSED }

@Entity
@Table(name = "git_repositories")
class GitRepository(
    @Column(name = "workspace_id", nullable = false)
    var workspaceId: UUID,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var provider: GitProvider,

    @Column(nullable = false)
    var fullName: String,

    @Column(nullable = false)
    var defaultBranch: String = "main",

    var webhookSecretHash: String? = null,

    var lastPushAt: Instant? = null
) : BaseEntity()

@Entity
@Table(name = "pull_requests")
class PullRequestEntity(
    @Column(name = "repo_id", nullable = false)
    var repoId: UUID,

    @Column(nullable = false)
    var number: Int,

    @Column(nullable = false)
    var title: String,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var status: PullRequestStatus = PullRequestStatus.OPEN,

    var authorId: UUID? = null
) : BaseEntity()

/** Links a Task to a commit / branch / pull request for the Developer Dashboard. */
@Entity
@Table(name = "task_git_links")
class TaskGitLink(
    @Column(name = "task_id", nullable = false)
    var taskId: UUID,

    @Column(nullable = false)
    var refType: String, // COMMIT | PULL_REQUEST | BRANCH

    @Column(nullable = false)
    var label: String,

    @Column(nullable = false)
    var url: String
) : BaseEntity()
