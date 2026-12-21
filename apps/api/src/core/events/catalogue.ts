export const PlatformEvents = {
  MembershipJoined: "membership.joined",
  EventRsvped: "event.rsvped",
} as const;

export interface MembershipJoinedPayload {
  userId: string;
  communityId: string;
  communityName?: string;
  displayName?: string;
}
