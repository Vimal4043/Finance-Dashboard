import { useState } from "react";
import { useAppContext } from "../../context/AppContext";

const initialForm = {
    title: "",
    amount: "",
    category: "",
    type: "Expense",
    date: "",
};

const TransactionForm = () => {
    const { addTransaction, role } = useAppContext();
    const [form, setForm] = useState(initialForm);

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.title || !form.amount || !form.category || !form.date) return;

        addTransaction(form);
        setForm(initialForm);
    };

    if (role !== "Admin") {
        return (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600 shadow-sm">
                Viewer mode is enabled. Switch to Admin to add new transactions.
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-900">Add Transaction</h2>
                <p className="text-sm text-slate-500">Admins can create new income or expense entries</p>
            </div>

            <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Transaction title"
                    required
                    className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                />

                <input
                    name="amount"
                    type="number"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="Amount"
                    required
                    className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                />

                <input
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="Category"
                    required
                    className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                />

                <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                >
                    <option value="Expense">Expense</option>
                    <option value="Income">Income</option>
                </select>

                <input
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                    className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                />

                <button
                    type="submit"
                    className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                    Add Transaction
                </button>
            </div>
        </form>
    );
};

export default TransactionForm;