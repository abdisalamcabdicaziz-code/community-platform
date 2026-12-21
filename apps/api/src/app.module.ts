import { Module } from "@nestjs/common";
import { ConditionalModule, EventEmitterModule } from "@nestjs/event-emitter";
import { MongooseModule } from "@nestjs/mongoose";
import { AuditModule } from "./core/audit/audit.module";
import { NotificationsModule } from "./core/notifications/notifications.module";
import { EventsModule } from "./modules/events/events.module";

@Module({
  imports: [
    EventEmitterModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGODB_URI ?? "mongodb://localhost:27017/community"),
    AuditModule,
    NotificationsModule,
    ConditionalModule.registerWhen(
      EventsModule,
      (env: NodeJS.ProcessEnv) =>
        (env.ENABLED_MODULES ?? "")
          .split(",")
          .map((s) => s.trim())
          .includes("events"),
    ),
  ],
})
export class AppModule {}
