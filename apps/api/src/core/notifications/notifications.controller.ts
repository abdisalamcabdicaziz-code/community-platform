import { Controller, Get, Param, Patch, Query, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { NotificationsService } from "./notifications.service";

@Controller("notifications")
@UseGuards(JwtAuthGuard)
export class NotificationsController {
  constructor(private readonly notifications: NotificationsService) {}

  @Get()
  list(@Req() req: { user: { sub: string } }, @Query("unreadOnly") unreadOnly?: string) {
    return this.notifications.listForUser(req.user.sub, unreadOnly === "true");
  }

  @Get("unread-count")
  async unreadCount(@Req() req: { user: { sub: string } }) {
    const count = await this.notifications.unreadCount(req.user.sub);
    return { count };
  }

  @Patch("read-all")
  async markAllRead(@Req() req: { user: { sub: string } }) {
    await this.notifications.markAllRead(req.user.sub);
    return { ok: true };
  }

  @Patch(":id/read")
  markRead(@Req() req: { user: { sub: string } }, @Param("id") id: string) {
    return this.notifications.markRead(req.user.sub, id);
  }
}
