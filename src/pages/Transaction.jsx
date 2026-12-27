
import { useState } from "react";

function Transactions({ accounts = [], transactions, setTransactions }) {

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const initialForm = {
    accountId: "",
    transactionType: "",
    amount: "",
    transactionDate: "",
    description: "",
    status: "",
  };

  const [form, setForm] = useState(initialForm);

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const save = (e) => {
    e.preventDefault();

    if (Number(form.amount) <= 0) {
      alert("Enter a valid amount");
      return;
    }

    if (editId) {
      setTransactions((prev) =>
        prev.map((t) => t.id === editId ? { ...form, id: editId } : t)
      );
    } else {
      setTransactions((prev) => [
        ...prev,
        { ...form, id: crypto.randomUUID() },
      ]);
    }

    setForm(initialForm);
    setEditId(null);
    setShowForm(false);
  };

  const edit = (t) => {
    setForm(t);
    setEditId(t.id);
    setShowForm(true);
  };

  const remove = (id) => {
    if (window.confirm("Delete transaction?")) {
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const filtered = transactions.filter((t) => {
    const account = accounts.find(
      (a) => String(a.id) === String(t.accountId)
    );

    return (
      (account?.accountNumber || "").toLowerCase().includes(search.toLowerCase()) ||
      t.transactionType.toLowerCase().includes(search.toLowerCase())
    );
  });

  const fields = [
    ["accountId", "Account"],
    ["transactionType", "Transaction Type"],
    ["amount", "Amount"],
    ["transactionDate", "Transaction Date"],
    ["description", "Description"],
    ["status", "Status"],
  ];

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#1e40af" }}>
            Transaction Management
          </h1>
          <p className="text-slate-500">Manage deposits and withdrawals</p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          + Add Transaction
        </button>
      </div>

      {showForm && (
        <form onSubmit={save} className="bg-white p-6 rounded-xl border grid grid-cols-1 md:grid-cols-2 gap-5">

          <h2 className="text-lg font-semibold md:col-span-2">
            {editId ? "Edit Transaction" : "Add New Transaction"}
          </h2>

          {fields.map(([name, label]) => (
            <div key={name}>
              <label className="block text-sm font-medium mb-2">
                {label}
              </label>

              {name === "accountId" ||
                name === "transactionType" ||
                name === "status" ? (
                <select
                  name={name}
                  value={form[name]}
                  onChange={change}
                  required
                  className="w-full border rounded-lg px-4 py-3"
                >
                  <option value="">Select {label}</option>

                  {(name === "accountId"
                    ? accounts.map((a) => ({
                      value: a.id,
                      label: a.accountNumber,
                    }))
                    : name === "transactionType"
                      ? ["Deposit", "Withdrawal"].map((v) => ({
                        value: v, label: v,
                      }))
                      : ["Completed", "Pending"].map((v) => ({
                        value: v, label: v,
                      }))
                  ).map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={
                    name === "amount" ? "number" :
                      name === "transactionDate" ? "date" : "text"
                  }
                  name={name}
                  value={form[name]}
                  onChange={change}
                  min={name === "amount" ? "0.01" : undefined}
                  step={name === "amount" ? "0.01" : undefined}
                  required={name !== "description"}
                  placeholder={`Enter ${label}`}
                  className="w-full border rounded-lg px-4 py-3"
                />
              )}
            </div>
          ))}

          <div className="md:col-span-2 flex gap-3">
            <button
              type="submit"
              disabled={!accounts.length}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
            >
              {editId ? "Update Transaction" : "Save Transaction"}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditId(null);
                setForm(initialForm);
              }}
              className="bg-slate-200 px-6 py-3 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl border">
        <div className="p-6 border-b flex justify-between items-center gap-4">
          <div>
            <h2 className="font-semibold text-lg" style={{ color: "#1e40af" }}>Transaction List</h2>
            <p className="text-sm text-slate-500">
              Total: {transactions.length}
            </p>
          </div>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="border rounded-lg px-4 py-3 w-64"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                {["Account", "Type", "Amount", "Date", "Description", "Status", "Actions"].map((h) => (
                  <th key={h} className="p-4">{h}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filtered.length ? filtered.map((t) => (
                <tr key={t.id} className="border-t">
                  <td className="p-4">
                    {accounts.find((a) => String(a.id) === String(t.accountId))?.accountNumber || "Unknown"}
                  </td>
                  <td className="p-4">{t.transactionType}</td>
                  <td className="p-4">₹{Number(t.amount).toLocaleString("en-IN")}</td>
                  <td className="p-4">{t.transactionDate}</td>
                  <td className="p-4">{t.description || "—"}</td>
                  <td className="p-4">{t.status}</td>
                  <td className="p-4 flex gap-3">
                    <button onClick={() => edit(t)} className="text-blue-600">Edit</button>
                    <button onClick={() => remove(t.id)} className="text-red-600">Delete</button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="7" className="text-center p-10 text-slate-400">
                    No transactions available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Transactions;


