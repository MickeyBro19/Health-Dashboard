import type { DomainStats } from "../types/domain";
import { HealthBadge } from "./HealthBadge";
import { formatRelativeTime } from "../utils/formatTime";

interface DomainTableProps {
    domains: DomainStats[];
    onView: (domain: DomainStats) => void;
}

export function DomainTable({ domains, onView }: DomainTableProps) {
    return (
        <table className="w-full mt-6 border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-50">
            <tr>
                <th className="px-3 py-2 text-left text-sm font-semibold text-gray-700">Domain</th>
                <th className="px-3 py-2 text-left text-sm font-semibold text-gray-700">Inboxes</th>
                <th className="px-3 py-2 text-left text-sm font-semibold text-gray-700">Sent</th>
                <th className="px-3 py-2 text-left text-sm font-semibold text-gray-700">Reply Rate</th>
                <th className="px-3 py-2 text-left text-sm font-semibold text-gray-700">Bounce Rate</th>
                <th className="px-3 py-2 text-left text-sm font-semibold text-gray-700">Health</th>
                <th className="px-3 py-2 text-left text-sm font-semibold text-gray-700">Sequencer</th>
                <th className="px-3 py-2 text-left text-sm font-semibold text-gray-700">Last Updated</th>
                <th className="px-3 py-2 text-left text-sm font-semibold text-gray-700">Action</th>
            </tr>
            </thead>

            <tbody>
            {domains.map((domain) => (
                <tr
                    key={domain.domain}
                    className="border-t hover:bg-gray-50"
                >
                    <td className="px-3 py-2 text-sm text-gray-800">
                        {domain.domain}
                    </td>

                    <td className="px-3 py-2 text-sm text-gray-800">
                        {domain.inboxCount}
                    </td>

                    <td className="px-3 py-2 text-sm text-gray-800">
                        {domain.totalSent}
                    </td>

                    <td
                        className={`px-3 py-2 text-sm font-semibold ${
                            domain.replyRate > 8
                                ? "text-green-600"
                                : domain.replyRate > 4
                                    ? "text-yellow-500"
                                    : "text-red-600"
                        }`}
                    >
                        {domain.replyRate.toFixed(2)}%
                    </td>

                    <td
                        className={`px-3 py-2 text-sm font-semibold ${
                            domain.bounceRate < 2
                                ? "text-green-600"
                                : domain.bounceRate < 4
                                    ? "text-yellow-500"
                                    : "text-red-600"
                        }`}
                    >
                        {domain.bounceRate.toFixed(2)}%
                    </td>

                    <td className="px-3 py-2">
                        <HealthBadge status={domain.health} />
                    </td>

                    <td className="px-3 py-2 text-sm text-gray-800">
                        {domain.sequencer}
                    </td>

                    <td className="px-3 py-2 text-sm text-gray-600">
                        {formatRelativeTime(domain.lastUpdated)}
                    </td>

                    <td className="px-3 py-2">
                        <button
                            onClick={() => onView(domain)}
                            className="px-3 py-1.5 text-sm rounded-md border border-gray-300 bg-white hover:bg-gray-100"
                        >
                            View
                        </button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}
