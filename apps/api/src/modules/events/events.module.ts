import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AuditModule } from "../../core/audit/audit.module";
import { NotificationsModule } from "../../core/notifications/notifications.module";
import { EventsController } from "./events.controller";
import { EventsService } from "./events.service";
import { CommunityEvent, CommunityEventSchema, Rsvp, RsvpSchema } from "./schemas/community-event.schema";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CommunityEvent.name, schema: CommunityEventSchema },
      { name: Rsvp.name, schema: RsvpSchema },
    ]),
    NotificationsModule,
    AuditModule,
  ],
  controllers: [EventsController],
  providers: [EventsService],
})
export class EventsModule {}
