import { Module } from "@nestjs/common";
import { EventEmitterModule } from "@nestjs/event-emitter";
import { MongooseModule } from "@nestjs/mongoose";
import { AuditModule } from "./core/audit/audit.module";
import { NotificationsModule } from "./core/notifications/notifications.module";

@Module({
  imports: [
    EventEmitterModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGODB_URI ?? "mongodb://localhost:27017/community"),
    AuditModule,
    NotificationsModule,
  ],
})
export class AppModule {}
