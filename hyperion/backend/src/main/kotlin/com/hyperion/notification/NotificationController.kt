package com.hyperion.notification

import com.hyperion.common.ApiResponse
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/v1/notifications")
class NotificationController(private val service: NotificationService) {

    @GetMapping
    fun list(@RequestParam userId: UUID) = ApiResponse.ok(service.listForUser(userId))

    @PostMapping("/{id}/read")
    fun markRead(@PathVariable id: UUID): ApiResponse<Unit> { service.markRead(id); return ApiResponse.ok(Unit) }

    @PostMapping("/read-all")
    fun markAllRead(@RequestParam userId: UUID): ApiResponse<Unit> { service.markAllRead(userId); return ApiResponse.ok(Unit) }
}
