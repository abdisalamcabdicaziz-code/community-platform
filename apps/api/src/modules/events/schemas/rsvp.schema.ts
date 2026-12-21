import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

@Schema({ timestamps: true })
export class Rsvp {
  @Prop({ type: Types.ObjectId, ref: "CommunityEvent", required: true })
  event: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: "User", required: true })
  user: Types.ObjectId;
}

export const RsvpSchema = SchemaFactory.createForClass(Rsvp);
RsvpSchema.index({ event: 1, user: 1 }, { unique: true });
