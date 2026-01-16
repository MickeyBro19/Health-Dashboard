import type { DomainStats } from "../types/domain";

interface DomainDrawerProps {
    domain: DomainStats;
    onClose: () => void;
}

export function DomainDrawer({ domain, onClose }: DomainDrawerProps) {
    return (
        <div className="fixed inset-0 z-50">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/20"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="absolute right-0 top-0 h-full w-[400px] bg-white shadow-xl p-6 overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {domain.domain}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-sm text-gray-500 hover:text-gray-900"
                    >
                        Close
                    </button>
                </div>

                {/* Meta info */}
                <div className="space-y-1 text-sm text-gray-700 mb-6">
                    <p>
                        <span className="font-medium">Sequencer:</span>{" "}
                        {domain.sequencer}
                    </p>
                    <p>
                        <span className="font-medium">Inboxes:</span>{" "}
                        {domain.inboxCount}
                    </p>
                </div>

                {/* Inbox list */}
                <h3 className="text-sm font-semibold text-gray-800 mb-2">
                    Inboxes
                </h3>

                <ul className="space-y-2">
                    {domain.inboxes.map((inbox) => (
                        <li
                            key={inbox.email}
                            className="border rounded-md p-3 text-sm"
                        >
                            <p className="font-medium text-gray-900">
                                {inbox.email}
                            </p>
                            <p className="text-gray-600">
                                Sent: {inbox.sent} · Replies: {inbox.replies} ·
                                Bounce: {inbox.bounceRate}%
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
