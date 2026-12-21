import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { AuditLog, AuditLogDocument } from "./audit.schema";

@Injectable()
export class AuditService {
  constructor(
    @InjectModel(AuditLog.name) private readonly model: Model<AuditLogDocument>,
  ) {}

  async record(input: {
    actorId: string;
    action: string;
    targetType: string;
    targetId: string;
    meta?: Record<string, unknown>;
  }) {
    return this.model.create({
      actorId: new Types.ObjectId(input.actorId),
      action: input.action,
      targetType: input.targetType,
      targetId: input.targetId,
      meta: input.meta,
    });
  }
}
