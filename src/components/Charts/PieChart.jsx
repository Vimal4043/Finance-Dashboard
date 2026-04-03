import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatCurrency } from "../../utils/helpers";
import EmptyState from "../dashboard/EmptyState";

const COLORS = ["#0f172a", "#2563eb", "#16a34a", "#f59e0b", "#e11d48", "#7c3aed"];

const CustomPieTooltip = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;

    const item = payload[0];

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-lg">
            <p className="text-sm font-semibold text-slate-900">{item.name}</p>
            <p className="text-sm text-slate-600">{formatCurrency(item.value)}</p>
        </div>
    );
};

const FinancePieChart = ({ data }) => {
    return (
        <div className="w-full min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
                <h2 className="text-lg font-bold text-slate-900">Expense Breakdown</h2>
                <p className="text-sm text-slate-500">Category-wise expense distribution</p>
            </div>

            {data.length === 0 ? (
                <EmptyState
                    title="No expense data"
                    description="Add an expense transaction to see category breakdown."
                />
            ) : (
                <ResponsiveContainer width="100%" height={320} minWidth={280}>
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={60}
                            outerRadius={95}
                            paddingAngle={3}
                        >
                            {data.map((entry, index) => (
                                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomPieTooltip />} />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            )}
        </div>
    );
};

export default FinancePieChart;