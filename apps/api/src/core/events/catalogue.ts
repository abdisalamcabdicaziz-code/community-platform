export const PlatformEvents = {
  MembershipJoined: "membership.joined",
} as const;

export interface MembershipJoinedPayload {
  userId: string;
  communityId: string;
  communityName?: string;
}
