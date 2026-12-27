function Dashboard({ customers = [], accounts = [], transactions = [] }) {
  const totalBalance = accounts.reduce(
    (total, account) => total + Number(account.openingBalance || 0),
    0
  );

  const cards = [
    { title: "Total Customers", value: customers.length },
    { title: "Total Accounts", value: accounts.length },
    { title: "Total Transactions", value: transactions.length },
    {
      title: "Total Account Balance",
      value: `₹${totalBalance.toLocaleString("en-IN")}`,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#1e40af" }}>
          Dashboard
        </h1>
        <p className="text-slate-500">
          Finance Management Overview
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => (
          <div key={card.title} className="p-6 rounded-xl shadow-sm border" style={{ color: "#1e40af" }}>
            <h2 className="text-slate-500 text-sm">{card.title}</h2>
            <p className="text-2xl font-bold text-blue-700 mt-3">
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;