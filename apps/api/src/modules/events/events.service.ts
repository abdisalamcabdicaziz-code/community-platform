import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { AuditService } from "../../core/audit/audit.service";
import { PlatformEvents } from "../../core/events/catalogue";
import { NotificationsService } from "../../core/notifications/notifications.service";
import { CreateEventDto } from "./dto/create-event.dto";
import { CommunityEvent, Rsvp } from "./schemas/community-event.schema";

@Injectable()
export class EventsService {
  constructor(
    @InjectModel(CommunityEvent.name) private events: Model<CommunityEvent>,
    @InjectModel(Rsvp.name) private rsvps: Model<Rsvp>,
    private notifications: NotificationsService,
    private audit: AuditService,
    private emitter: EventEmitter2,
  ) {}

  async create(dto: CreateEventDto, userId: string) {
    const startsAt = new Date(dto.startsAt);
    const endsAt = new Date(dto.endsAt);
    if (endsAt <= startsAt) throw new BadRequestException("The event must end after it starts");
    if (startsAt <= new Date()) throw new BadRequestException("The event must be in the future");

    const clash = await this.events
      .findOne({
        community: dto.community,
        venue: dto.venue,
        status: "scheduled",
        startsAt: { $lt: endsAt },
        endsAt: { $gt: startsAt },
      })
      .lean();
    if (clash) {
      throw new ConflictException(`${dto.venue} is already booked for "${clash.title}" then`);
    }
    return this.events.create({ ...dto, startsAt, endsAt, createdBy: userId });
  }

  listUpcoming(communityId?: string) {
    const filter: Record<string, unknown> = { status: "scheduled", startsAt: { $gt: new Date() } };
    if (communityId) filter.community = communityId;
    return this.events.find(filter).sort({ startsAt: 1 }).limit(50).lean();
  }

  async findOne(id: string) {
    const event = await this.events.findById(id).lean();
    if (!event) throw new NotFoundException("Event not found");
    return event;
  }

  async rsvp(eventId: string, userId: string) {
    const existing = await this.findOne(eventId);
    if (existing.status !== "scheduled") throw new ForbiddenException("Event is not scheduled");

    try {
      await this.rsvps.create({ event: eventId, user: userId });
    } catch (err: any) {
      if (err?.code === 11000) throw new ConflictException("You've already RSVPed");
      throw err;
    }

    const event = await this.events.findOneAndUpdate(
      { _id: eventId, status: "scheduled", $expr: { $lt: ["$rsvpCount", "$capacity"] } },
      { $inc: { rsvpCount: 1 } },
      { new: true },
    );
    if (!event) {
      await this.rsvps.deleteOne({ event: eventId, user: userId });
      throw new ConflictException("Sorry, this event is full");
    }

    this.emitter.emit(PlatformEvents.EventRsvped, { eventId, userId });
    await this.notifications.notify(
      event.createdBy.toString(),
      PlatformEvents.EventRsvped,
      `Someone RSVPed to ${event.title} (${event.rsvpCount}/${event.capacity})`,
      `/events/${eventId}`,
    );
    return { rsvpCount: event.rsvpCount, capacity: event.capacity };
  }

  async cancel(eventId: string, userId: string) {
    const event = await this.findOne(eventId);
    await this.events.updateOne({ _id: eventId }, { status: "cancelled" });
    await this.audit.record(userId, "event.cancelled", `event:${eventId}`, { title: event.title });
  }
}
