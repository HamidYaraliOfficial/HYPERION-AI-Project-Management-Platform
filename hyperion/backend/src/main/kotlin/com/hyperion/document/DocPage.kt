package com.hyperion.document

import com.hyperion.common.BaseEntity
import jakarta.persistence.*
import java.util.UUID

@Entity
@Table(name = "doc_pages")
class DocPage(
    @Column(name = "workspace_id", nullable = false)
    var workspaceId: UUID,

    @Column(name = "parent_id")
    var parentId: UUID? = null,

    @Column(nullable = false)
    var title: String,

    @Column(nullable = false)
    var icon: String = "📄",

    @Column(name = "author_id", nullable = false)
    var authorId: UUID,

    @Column(nullable = false)
    var favorite: Boolean = false,

    /** Rich content stored as block JSON (heading/paragraph/checklist/code/table/etc). */
    @Column(columnDefinition = "jsonb", nullable = false)
    var blocksJson: String = "[]"
) : BaseEntity()

@Entity
@Table(name = "doc_page_versions")
class DocPageVersion(
    @Column(name = "page_id", nullable = false)
    var pageId: UUID,

    @Column(name = "author_id", nullable = false)
    var authorId: UUID,

    @Column(columnDefinition = "jsonb", nullable = false)
    var blocksJson: String
) : BaseEntity()
