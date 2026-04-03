import { useAppContext } from "../../context/AppContext";

const RoleToggle = () => {
  const { role, setRole } = useAppContext();

  return (
    <div className="w-40 inline-flex rounded-2xl border border-slate-200 bg-slate-50 p-1">
      {["Admin", "Viewer"].map((item) => (
        <button
          key={item}
          onClick={() => setRole(item)}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            role === item
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default RoleToggle;