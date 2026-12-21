import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type CommunityEventDocument = HydratedDocument<CommunityEvent>;
export type RsvpDocument = HydratedDocument<Rsvp>;

@Schema({ timestamps: true })
export class CommunityEvent {
  @Prop({ type: Types.ObjectId, ref: "Community", required: true }) community!: Types.ObjectId;
  @Prop({ required: true, trim: true }) title!: string;
  @Prop({ default: "" }) description!: string;
  @Prop({ required: true, trim: true }) venue!: string;
  @Prop({ required: true }) startsAt!: Date;
  @Prop({ required: true }) endsAt!: Date;
  @Prop({ required: true, min: 1 }) capacity!: number;
  @Prop({ default: 0 }) rsvpCount!: number;
  @Prop({ enum: ["scheduled", "cancelled"], default: "scheduled" }) status!: string;
  @Prop({ type: Types.ObjectId, ref: "User", required: true }) createdBy!: Types.ObjectId;
}
export const CommunityEventSchema = SchemaFactory.createForClass(CommunityEvent);
CommunityEventSchema.index({ community: 1, venue: 1, startsAt: 1 });

@Schema({ timestamps: true })
export class Rsvp {
  @Prop({ type: Types.ObjectId, ref: "CommunityEvent", required: true }) event!: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: "User", required: true }) user!: Types.ObjectId;
}
export const RsvpSchema = SchemaFactory.createForClass(Rsvp);
RsvpSchema.index({ event: 1, user: 1 }, { unique: true });
