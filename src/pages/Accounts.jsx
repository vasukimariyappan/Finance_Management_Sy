
import { useMemo, useState } from "react";

function Accounts({ customers = [], accounts, setAccounts }) {

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const initialForm = {
    customerId: "",
    accountType: "",
    accountNumber: "",
    openingBalance: "",
  };

  const [formData, setFormData] = useState(initialForm);

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add or update account
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.customerId || !formData.accountType ||
      !formData.accountNumber || formData.openingBalance === "") {
      alert("Please fill all fields");
      return;
    }

    if (Number(formData.openingBalance) < 0) {
      alert("Opening balance cannot be negative");
      return;
    }

    const duplicate = accounts.some(
      (account) =>
        account.accountNumber === formData.accountNumber &&
        account.id !== editingId
    );

    if (duplicate) {
      alert("Account number already exists");
      return;
    }

    if (editingId !== null) {
      setAccounts((prev) =>
        prev.map((account) =>
          account.id === editingId
            ? { ...formData, id: editingId }
            : account
        )
      );
    } else {
      setAccounts((prev) => [
        ...prev,
        {
          ...formData,
          id: crypto.randomUUID(),
        },
      ]);
    }

    setFormData(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  // Edit account
  const handleEdit = (account) => {
    setFormData({
      customerId: account.customerId,
      accountType: account.accountType,
      accountNumber: account.accountNumber,
      openingBalance: account.openingBalance,
    });

    setEditingId(account.id);
    setShowForm(true);
  };

  // Delete account
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this account?"
    );

    if (confirmDelete) {
      setAccounts((prev) =>
        prev.filter((account) => account.id !== id)
      );
    }
  };

  // Search accounts
  const filteredAccounts = useMemo(() => {
    return accounts.filter((account) => {
      const customer = customers.find(
        (c) => String(c.id) === String(account.customerId)
      );

      const customerName =
        customer?.name || customer?.customerName || "";

      return (
        account.accountNumber
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        customerName.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [accounts, customers, search]);

  const getCustomerName = (customerId) => {
    const customer = customers.find(
      (c) => String(c.id) === String(customerId)
    );

    return customer?.name || customer?.customerName || "Unknown";
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(initialForm);
  };

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#1e40af" }} >
            Account Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage customer bank accounts
          </p>
        </div>

        <button
          onClick={() => {
            setEditingId(null);
            setFormData(initialForm);
            setShowForm(!showForm);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
        >
          + Add Account
        </button>
      </div>

      {/* Account Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

          <h2 className="text-lg font-semibold text-slate-800 mb-5">
            {editingId ? "Edit Account" : "Add New Account"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Customer Dropdown */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Select Customer
                </label>

                <select
                  name="customerId"
                  value={formData.customerId}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Customer</option>

                  {customers.map((customer) => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name || customer.customerName}
                    </option>
                  ))}
                </select>

                {customers.length === 0 && (
                  <p className="text-xs text-amber-600 mt-2">
                    No customers available. Add a customer first.
                  </p>
                )}
              </div>

              {/* Account Type */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Account Type
                </label>

                <select
                  name="accountType"
                  value={formData.accountType}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Account Type</option>
                  <option value="Savings">Savings</option>
                  <option value="Current">Current</option>
                </select>
              </div>

              {/* Account Number */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Account Number
                </label>

                <input
                  type="text"
                  name="accountNumber"
                  value={formData.accountNumber}
                  onChange={handleChange}
                  placeholder="Enter account number"
                  required
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Opening Balance */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Opening Balance (₹)
                </label>

                <input
                  type="number"
                  name="openingBalance"
                  value={formData.openingBalance}
                  onChange={handleChange}
                  placeholder="Enter opening balance"
                  min="0"
                  step="0.01"
                  required
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

            </div>

            {/* Form Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                type="submit"
                disabled={customers.length === 0}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg"
              >
                {editingId ? "Update Account" : "Save Account"}
              </button>

              <button
                type="button"
                onClick={closeForm}
                className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-5 py-2.5 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Account List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200">

        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold" style={{ color: "#1e40af" }}>
              Account List
            </h2>
            <p className="text-sm text-slate-500">
              Total Accounts: {accounts.length}
            </p>
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search account or customer..."
            className="w-full sm:w-72 border border-slate-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">

            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Account Number</th>
                <th className="px-5 py-4">Account Type</th>
                <th className="px-5 py-4">Opening Balance</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAccounts.length > 0 ? (
                filteredAccounts.map((account) => (
                  <tr
                    key={account.id}
                    className="border-t border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 font-medium text-slate-800">
                      {getCustomerName(account.customerId)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {account.accountNumber}
                    </td>

                    <td className="px-5 py-4">
                      <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                        {account.accountType}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      ₹{Number(account.openingBalance).toLocaleString("en-IN")}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(account)}
                          className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(account.id)}
                          className="text-red-600 hover:text-red-800 font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-12 text-slate-400"
                  >
                    {search
                      ? "No matching accounts found."
                      : "No accounts available. Click Add Account to get started."}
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

export default Accounts;
