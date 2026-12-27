const Sidebar = ({ activePage, setActivePage }) => {

  const menuItems = [
    "Dashboard",
    "Customers",
    "Accounts",
    "Transactions",
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">


      <p className="text-xs text-slate-400 uppercase mb-4">
        Finanace Management
      </p>

      <nav className="space-y-3">

        {menuItems.map((item) => (

          <button
            key={item}
            onClick={() => setActivePage(item)}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${activePage === item
              ? "bg-blue-600 text-white"
              : "text-slate-300 hover:bg-slate-700"
              }`}
          >
            {item}
          </button>

        ))}

      </nav>

    </aside>
  );
};

export default Sidebar;