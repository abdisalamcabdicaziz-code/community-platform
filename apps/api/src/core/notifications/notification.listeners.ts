import { Injectable } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";
import {
  PlatformEvents,
  type MembershipJoinedPayload,
} from "../events/catalogue";
import { NotificationsService } from "./notifications.service";

@Injectable()
export class NotificationListeners {
  constructor(private readonly notifications: NotificationsService) {}

  @OnEvent(PlatformEvents.MembershipJoined)
  async onMemberJoined(payload: MembershipJoinedPayload) {
    await this.notifications.create({
      userId: payload.userId,
      type: "membership.joined",
      message: `Welcome to ${payload.communityName}, ${payload.displayName}!`,
      link: `/communities/${payload.communityId}`,
    });
  }
}
