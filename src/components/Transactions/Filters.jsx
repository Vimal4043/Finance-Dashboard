import { useAppContext } from "../../context/AppContext";

const Filters = () => {
    const { filters, setFilters, categories, types } = useAppContext();

    const updateFilter = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-900">Filters</h2>
                <p className="text-sm text-slate-500">Search and narrow transaction records</p>
            </div>

            <div className="grid gap-3 md:grid-cols-3">

                {/* Search */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-slate-700">Search</label>
                    <input
                        type="text"
                        value={filters.search}
                        onChange={(e) => updateFilter("search", e.target.value)}
                        placeholder="Search by title, category or type"
                        className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
                    />
                </div>

                {/* Category */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-slate-700">Category</label>
                    <select
                        value={filters.category}
                        onChange={(e) => updateFilter("category", e.target.value)}
                        className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
                    >
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Type */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-slate-700">Type</label>
                    <select
                        value={filters.type}
                        onChange={(e) => updateFilter("type", e.target.value)}
                        className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
                    >
                        {types.map((type) => (
                            <option key={type} value={type}>
                                {type}
                            </option>
                        ))}
                    </select>
                </div>

            </div>
        </div>
    );
};

export default Filters;