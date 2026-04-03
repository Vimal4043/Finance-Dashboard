import RoleToggle from "./RoleToggle";

const Navbar = () => {
  return (
    <header className="rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Finance Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Track summary, analyze transactions, explore charts.
          </p>
        </div>

        <RoleToggle />
      </div>
    </header>
  );
};

export default Navbar;