import {
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { formatCurrency } from "../../utils/helpers";

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || !payload.length) return null;

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-lg">
            <p className="mb-2 text-sm font-semibold text-slate-900">{label}</p>
            {payload.map((entry) => (
                <p key={entry.dataKey} className="text-sm text-slate-600">
                    <span className="font-medium capitalize" style={{ color: entry.color }}>
                        {entry.dataKey}
                    </span>{" "}
                    : {formatCurrency(entry.value)}
                </p>
            ))}
        </div>
    );
};

const FinanceLineChart = ({ data }) => {
    return (
        <div className="w-full min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
                <h2 className="text-lg font-bold text-slate-900">Monthly Trend</h2>
                <p className="text-sm text-slate-500">Income and expense overview by month</p>
            </div>

            <ResponsiveContainer width="100%" height={320} minWidth={280}>
                <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
                    {/* <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" /> */}
                    <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 12 }} />
                    <YAxis
                        tick={{ fill: "#64748b", fontSize: 12 }}
                        tickFormatter={(value) => `₹${value / 1000}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Line
                        type="monotone"
                        dataKey="income"
                        stroke="#16a34a"
                        strokeWidth={3}
                        activeDot={{ r: 6 }}
                    />
                    <Line
                        type="monotone"
                        dataKey="expense"
                        stroke="#e11d48"
                        strokeWidth={3}
                        activeDot={{ r: 6 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default FinanceLineChart;