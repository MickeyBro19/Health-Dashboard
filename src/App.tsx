import { useMemo, useState } from "react";
import { generateDomains } from "./data/generateDomains";
import type { DomainStats } from "./types/domain";
import { DomainTable } from "./components/DomainTable";
import { DomainDrawer } from "./components/DomainDrawer";

function App() {
    const [domains] = useState<DomainStats[]>(() => generateDomains(500));

    const [search, setSearch] = useState("");
    const [healthFilter, setHealthFilter] =
        useState<"all" | "good" | "warning" | "bad">("all");
    const [sequencerFilter, setSequencerFilter] =
        useState<"all" | "instantly" | "smartlead">("all");

    const [selectedDomain, setSelectedDomain] =
        useState<DomainStats | null>(null);

    const filteredDomains = useMemo(() => {
        return domains.filter((domain) => {
            const matchesSearch = domain.domain
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesHealth =
                healthFilter === "all" || domain.health === healthFilter;

            const matchesSequencer =
                sequencerFilter === "all" ||
                domain.sequencer === sequencerFilter;

            return matchesSearch && matchesHealth && matchesSequencer;
        });
    }, [domains, search, healthFilter, sequencerFilter]);

    const summary = useMemo(() => {
        const totalDomains = filteredDomains.length;

        if (totalDomains === 0) {
            return {
                totalDomains: 0,
                totalInboxes: 0,
                avgReplyRate: 0,
                avgBounceRate: 0,
            };
        }

        const totalInboxes = filteredDomains.reduce(
            (sum, d) => sum + d.inboxCount,
            0
        );

        const avgReplyRate =
            filteredDomains.reduce((sum, d) => sum + d.replyRate, 0) /
            totalDomains;

        const avgBounceRate =
            filteredDomains.reduce((sum, d) => sum + d.bounceRate, 0) /
            totalDomains;

        return {
            totalDomains,
            totalInboxes,
            avgReplyRate,
            avgBounceRate,
        };
    }, [filteredDomains]);

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <h1 className="text-2xl font-semibold text-gray-900">
                Domain Health Dashboard
            </h1>

            {/* Summary */}
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <p className="text-sm text-gray-500">Total Domains</p>
                    <p className="text-lg font-semibold">
                        {summary.totalDomains}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">Total Inboxes</p>
                    <p className="text-lg font-semibold">
                        {summary.totalInboxes}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">Avg Reply Rate</p>
                    <p className="text-lg font-semibold">
                        {summary.avgReplyRate.toFixed(2)}%
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">Avg Bounce Rate</p>
                    <p className="text-lg font-semibold">
                        {summary.avgBounceRate.toFixed(2)}%
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className="mt-6 flex flex-wrap gap-3">
                <input
                    type="text"
                    placeholder="Search domain..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="px-3 py-2 border rounded-md text-sm"
                />

                <select
                    value={healthFilter}
                    onChange={(e) =>
                        setHealthFilter(e.target.value as never)
                    }
                    className="px-3 py-2 border rounded-md text-sm"
                >
                    <option value="all">All Health</option>
                    <option value="good">Good</option>
                    <option value="warning">Warning</option>
                    <option value="bad">Bad</option>
                </select>

                <select
                    value={sequencerFilter}
                    onChange={(e) =>
                        setSequencerFilter(e.target.value as never)
                    }
                    className="px-3 py-2 border rounded-md text-sm"
                >
                    <option value="all">All Sequencers</option>
                    <option value="instantly">Instantly</option>
                    <option value="smartlead">SmartLead</option>
                </select>
            </div>

            <p className="mt-4 text-sm text-gray-600">
                Showing {filteredDomains.length} domains
            </p>

            <DomainTable
                domains={filteredDomains}
                onView={(domain) => setSelectedDomain(domain)}
            />

            {selectedDomain && (
                <DomainDrawer
                    domain={selectedDomain}
                    onClose={() => setSelectedDomain(null)}
                />
            )}
        </div>
    );
}

export default App;
