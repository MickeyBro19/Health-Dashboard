import type { DomainStats, HealthStatus } from "../types/domain";

const healthStates: HealthStatus[] = ["good", "warning", "bad"];

function generateInboxes(count: number) {
    return Array.from({ length: count }).map((_, i) => ({
        email: `inbox${i + 1}@example.com`,
        sent: 100 + Math.floor(Math.random() * 500),
        replies: Math.floor(Math.random() * 50),
        bounceRate: Number((Math.random() * 5).toFixed(2)),
    }));
}


export function generateDomains(count = 400): DomainStats[] {
    return Array.from({ length: count }).map((_, index) => {
        const health = healthStates[Math.floor(Math.random() * healthStates.length)];
        const minutesAgo = Math.floor(Math.random() * 180);

        return {
            domain: `domain-${index + 1}.com`,
            inboxCount: 20 + Math.floor(Math.random() * 40),
            totalSent: 5000 + Math.floor(Math.random() * 20000),
            replyRate: Number((Math.random() * 12).toFixed(2)),
            bounceRate: Number((Math.random() * 5).toFixed(2)),
            health,
            sequencer: Math.random() > 0.5 ? "instantly" : "smartlead",
            lastUpdated: new Date(Date.now() - minutesAgo * 60000).toISOString(),
            inboxes: generateInboxes(10),
        };
    });
}
