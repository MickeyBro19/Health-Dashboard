export type HealthStatus="good" | "warning" | "bad";

export interface InboxStats {
    email: string;
    sent: number;
    replies: number;
    bounceRate: number;
}

export interface DomainStats {
    domain: string;
    inboxCount: number;
    totalSent: number;
    replyRate: number;
    bounceRate: number;
    health: HealthStatus;
    sequencer: "instantly" | "smartlead"
    lastUpdated:string; //ISO timestamps
    inboxes: InboxStats[]
}

