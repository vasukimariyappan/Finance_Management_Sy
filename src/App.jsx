import { useState } from "react";

import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";

import Dashboard from "./pages/Dashboard";
import Customer from "./pages/Customer";
import Accounts from "./pages/Accounts";
import Transactions from "./pages/Transaction";

function App() {

  const [activePage, setActivePage] = useState("Dashboard");

  // Shared customer data
  const [customers, setCustomers] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="flex-1">

        <Navbar />

        <main className="p-8">

          {activePage === "Dashboard" && (
            <Dashboard
              customers={customers}
              accounts={accounts}
              transactions={transactions}
            />
          )}

          {activePage === "Customers" && (
            <Customer
              customers={customers}
              setCustomers={setCustomers}
            />
          )}

          {activePage === "Accounts" && (
            <Accounts customers={customers}
              accounts={accounts}
              setAccounts={setAccounts}
            />
          )}

          {activePage === "Transactions" && (
            <Transactions accounts={accounts}
              transactions={transactions}
              setTransactions={setTransactions}
            />
          )}

        </main>

      </div>

    </div>
  );
}

export default App;