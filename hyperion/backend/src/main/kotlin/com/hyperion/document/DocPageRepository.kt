package com.hyperion.document

import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface DocPageRepository : JpaRepository<DocPage, UUID> {
    fun findAllByWorkspaceId(workspaceId: UUID): List<DocPage>
    fun findAllByWorkspaceIdAndFavoriteTrue(workspaceId: UUID): List<DocPage>
}

interface DocPageVersionRepository : JpaRepository<DocPageVersion, UUID> {
    fun findAllByPageIdOrderByCreatedAtDesc(pageId: UUID): List<DocPageVersion>
}
