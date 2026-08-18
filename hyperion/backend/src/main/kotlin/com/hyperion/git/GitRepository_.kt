package com.hyperion.git

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface GitRepositoryRepository : JpaRepository<GitRepository, UUID> {
    fun findAllByWorkspaceId(workspaceId: UUID): List<GitRepository>
}

interface PullRequestRepository : JpaRepository<PullRequestEntity, UUID> {
    fun findAllByRepoId(repoId: UUID): List<PullRequestEntity>
}

interface TaskGitLinkRepository : JpaRepository<TaskGitLink, UUID> {
    fun findAllByTaskId(taskId: UUID): List<TaskGitLink>
}
