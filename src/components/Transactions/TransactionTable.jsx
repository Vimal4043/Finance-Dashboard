import { useMemo, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { formatCurrency } from "../../utils/helpers";
import EmptyState from "../dashboard/EmptyState";

const TransactionTable = () => {
    const { filteredTransactions } = useAppContext();
    const [sortOrder, setSortOrder] = useState("latest");

    const sortedTransactions = useMemo(() => {
        const copied = [...filteredTransactions];

        if (sortOrder === "highest") {
            return copied.sort((a, b) => b.amount - a.amount);
        }

        if (sortOrder === "lowest") {
            return copied.sort((a, b) => a.amount - b.amount);
        }

        return copied.sort((a, b) => new Date(b.date) - new Date(a.date));
    }, [filteredTransactions, sortOrder]);

    return (
        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Transactions</h2>
                    <p className="text-sm text-slate-500">Search, filter, and review all records</p>
                </div>

                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="rounded-2xl border border-slate-200 px-4 py-2 text-sm outline-none focus:border-slate-400"
                >
                    <option value="latest">Latest first</option>
                    <option value="highest">Highest amount</option>
                    <option value="lowest">Lowest amount</option>
                </select>
            </div>

            {sortedTransactions.length === 0 ? (
                <div className="p-5">
                    <EmptyState
                        title="No transactions found"
                        description="Try changing your filters or add a new transaction."
                    />
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left">
                        <thead className="bg-slate-50 text-sm text-slate-500">
                            <tr>
                                <th className="px-5 py-4 font-semibold">Title</th>
                                <th className="px-5 py-4 font-semibold">Category</th>
                                <th className="px-5 py-4 font-semibold">Type</th>
                                <th className="px-5 py-4 font-semibold">Date</th>
                                <th className="px-5 py-4 font-semibold">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedTransactions.map((item) => (
                                <tr key={item.id} className="border-t border-slate-100 text-sm">
                                    <td className="px-5 py-4 font-medium text-slate-900">{item.title}</td>
                                    <td className="px-5 py-4 text-slate-600">{item.category}</td>
                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${item.type === "Income"
                                                    ? "bg-emerald-100 text-emerald-700"
                                                    : "bg-rose-100 text-rose-700"
                                                }`}
                                        >
                                            {item.type}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-slate-600">{item.date}</td>
                                    <td
                                        className={`px-5 py-4 font-semibold ${item.type === "Income" ? "text-emerald-600" : "text-rose-600"
                                            }`}
                                    >
                                        {item.type === "Income" ? "+" : "-"} {formatCurrency(item.amount)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default TransactionTable;