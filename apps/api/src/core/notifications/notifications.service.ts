import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { Notification, NotificationDocument } from "./notification.schema";

@Injectable()
export class NotificationsService {
  constructor(
    @InjectModel(Notification.name) private readonly model: Model<NotificationDocument>,
  ) {}

  async create(input: {
    userId: string;
    type: string;
    message: string;
    link?: string;
  }) {
    return this.model.create({
      user: new Types.ObjectId(input.userId),
      type: input.type,
      message: input.message,
      link: input.link,
    });
  }

  async listForUser(userId: string, unreadOnly = false) {
    const filter: Record<string, unknown> = { user: new Types.ObjectId(userId) };
    if (unreadOnly) filter.read = false;
    return this.model.find(filter).sort({ createdAt: -1 }).limit(50).lean();
  }

  async unreadCount(userId: string) {
    return this.model.countDocuments({ user: new Types.ObjectId(userId), read: false });
  }

  async markRead(userId: string, id: string) {
    return this.model
      .findOneAndUpdate(
        { _id: new Types.ObjectId(id), user: new Types.ObjectId(userId) },
        { $set: { read: true } },
        { new: true },
      )
      .lean();
  }

  async markAllRead(userId: string) {
    await this.model.updateMany(
      { user: new Types.ObjectId(userId), read: false },
      { $set: { read: true } },
    );
  }
}
