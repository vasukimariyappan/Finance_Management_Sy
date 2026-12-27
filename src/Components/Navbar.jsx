const Navbar = () => {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-8">

      <div>
        <h2 className="text-xl font-semibold" style={{ color: "#1e40af" }}>
          Finance Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-4">

        <span className="text-slate-600">
          Welcome, Admin
        </span>

        <div className="w-10 h-10 rounded-full bg-blue-100
          text-blue-700 flex items-center justify-center font-bold">
          A
        </div>

      </div>

    </header>
  );
};

export default Navbar;