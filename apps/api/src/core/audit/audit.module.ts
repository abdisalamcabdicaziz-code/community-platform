import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Injectable } from "@nestjs/common";
import { Model, Types } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class AuditLog {
  @Prop({ type: Types.ObjectId, ref: "User", default: null })
  actor: Types.ObjectId | null;

  @Prop({ required: true })
  action: string;

  @Prop({ required: true })
  target: string;

  @Prop({ type: Object, default: {} })
  meta: Record<string, unknown>;
}

export const AuditLogSchema = SchemaFactory.createForClass(AuditLog);

@Injectable()
export class AuditService {
  constructor(@InjectModel(AuditLog.name) private model: Model<AuditLog>) {}

  record(actorId: string | null, action: string, target: string, meta: Record<string, unknown> = {}) {
    return this.model.create({ actor: actorId, action, target, meta });
  }
}

@Module({
  imports: [MongooseModule.forFeature([{ name: AuditLog.name, schema: AuditLogSchema }])],
  providers: [AuditService],
  exports: [AuditService],
})
export class AuditModule {}
