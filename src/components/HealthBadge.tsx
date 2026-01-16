import type { HealthStatus } from "../types/domain";

interface HealthBadgeProps {
    status: HealthStatus;
}

export function HealthBadge({ status }: HealthBadgeProps) {
    const colorMap: Record<HealthStatus, string> = {
        good: "#16a34a",
        warning: "#f59e0b",
        bad: "#dc2626",
    };

    return (
        <span
            style={{
                padding: "4px 8px",
                borderRadius: "12px",
                fontSize: "12px",
                fontWeight: 600,
                color: "white",
                backgroundColor: colorMap[status],
                textTransform: "capitalize",
            }}
        >
      {status}
    </span>
    );
}
