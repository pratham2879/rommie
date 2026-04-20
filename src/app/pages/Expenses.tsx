import { useState, useEffect } from "react";
import { Plus, DollarSign, Check, Clock, Upload, X, AlertTriangle, Undo } from "lucide-react";
import { useRoommates } from "../context/RoommateContext";

// Filters — future improvement

interface Expense {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  splitWith: string[];
  yourShare: number;
  paid: boolean;
  paidBy: string[];
  customSplits?: { [key: string]: number };
}

export function Expenses() {
  const { roommateNames } = useRoommates();

  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: "1",
      name: "Internet",
      amount: 60,
      dueDate: "Feb 28",
      splitWith: ["You", "Sarah", "Mike"],
      yourShare: 20,
      paid: true,
      paidBy: ["You", "Sarah", "Mike"],
    },
    {
      id: "2",
      name: "Electricity",
      amount: 135,
      dueDate: "Feb 26",
      splitWith: ["You", "Sarah", "Mike"],
      yourShare: 45,
      paid: false,
      paidBy: ["Sarah"],
    },
    {
      id: "3",
      name: "Water",
      amount: 45,
      dueDate: "Mar 1",
      splitWith: ["You", "Sarah", "Mike"],
      yourShare: 15,
      paid: false,
      paidBy: [],
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newExpense, setNewExpense] = useState({
    name: "",
    amount: "",
    dueDate: "",
    splitEqually: true,
  });
  const [customSplits, setCustomSplits] = useState<{ [key: string]: string }>({});
  const [confirmingPayId, setConfirmingPayId] = useState<string | null>(null);

  // Initialize customSplits dynamically from roommates when form opens
  useEffect(() => {
    if (showAddForm) {
      const initial: { [key: string]: string } = {};
      roommateNames.forEach((name) => {
        initial[name] = "";
      });
      setCustomSplits(initial);
    }
  }, [showAddForm, roommateNames]);

  const totalOwed = expenses
    .filter((e) => !e.paid && !e.paidBy.includes("You"))
    .reduce((sum, e) => sum + e.yourShare, 0);

  const handleAddExpense = () => {
    if (newExpense.name && newExpense.amount && newExpense.dueDate) {
      const amount = parseFloat(newExpense.amount);
      let yourShare = amount / roommateNames.length;
      let splits: { [key: string]: number } | undefined;

      if (!newExpense.splitEqually) {
        splits = {};
        roommateNames.forEach((roommate) => {
          splits![roommate] = parseFloat(customSplits[roommate]) || 0;
        });
        yourShare = splits["You"] ?? 0;
      }

      const expense: Expense = {
        id: Date.now().toString(),
        name: newExpense.name,
        amount,
        dueDate: newExpense.dueDate,
        splitWith: roommateNames,
        yourShare,
        paid: false,
        paidBy: [],
        customSplits: splits,
      };
      setExpenses([...expenses, expense]);
      setNewExpense({ name: "", amount: "", dueDate: "", splitEqually: true });
      setCustomSplits({});
      setShowAddForm(false);
    }
  };

  // Step 1: trigger confirmation modal
  const requestMarkAsPaid = (id: string) => {
    setConfirmingPayId(id);
  };

  // Step 2: confirmed — mark paid (undoable anytime via the Paid button)
  const confirmMarkAsPaid = () => {
    if (!confirmingPayId) return;
    setExpenses(
      expenses.map((e) =>
        e.id === confirmingPayId
          ? {
              ...e,
              paidBy: e.paidBy.includes("You") ? e.paidBy : [...e.paidBy, "You"],
              paid: [...e.paidBy, "You"].length >= e.splitWith.length,
            }
          : e
      )
    );
    setConfirmingPayId(null);
  };

  const handleUndoPaid = (expenseId: string) => {
    setExpenses((prev) =>
      prev.map((e) =>
        e.id === expenseId
          ? { ...e, paidBy: e.paidBy.filter((p) => p !== "You"), paid: false }
          : e
      )
    );
  };

  const confirmingExpense = expenses.find((e) => e.id === confirmingPayId);

  return (
    <div className="p-6 space-y-6">
      {/* Confirm Pay Modal */}
      {confirmingPayId && confirmingExpense && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="font-bold text-gray-900">Mark as Paid?</h3>
            </div>
            <p className="text-gray-600 text-sm mb-1">
              Mark your share of{" "}
              <strong>{confirmingExpense.name}</strong> (${confirmingExpense.yourShare.toFixed(2)}) as paid?
            </p>
            <p className="text-gray-500 text-xs mb-6">
              You can still undo this anytime by clicking the Paid button.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmingPayId(null)}
                className="flex-1 bg-gray-100 text-gray-700 rounded-xl py-3 font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmMarkAsPaid}
                className="flex-1 bg-purple-600 text-white rounded-xl py-3 font-medium hover:bg-purple-700 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Owed Dashboard */}
      <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg">
        <p className="text-sm opacity-90">You Currently Owe</p>
        <p className="text-5xl font-bold mt-2">${totalOwed.toFixed(2)}</p>
        <div className="mt-4 pt-4 border-t border-purple-400 space-y-2">
          {expenses
            .filter((e) => !e.paidBy.includes("You") && !e.paid)
            .map((e) => (
              <div key={e.id} className="flex justify-between text-sm">
                <span>{e.name}</span>
                <span className="font-medium">${e.yourShare.toFixed(2)}</span>
              </div>
            ))}
        </div>
      </div>

      {/* Add Expense Button */}
      <button
        onClick={() => setShowAddForm(!showAddForm)}
        className="w-full bg-purple-600 text-white rounded-xl py-4 font-medium flex items-center justify-center gap-2 hover:bg-purple-700 transition-colors shadow-md"
      >
        <Plus className="w-5 h-5" />
        Add Expense
      </button>

      {/* Add Expense Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-gray-900">New Expense</h3>
            <button
              onClick={() => setShowAddForm(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expense Name
            </label>
            <input
              type="text"
              value={newExpense.name}
              onChange={(e) => setNewExpense({ ...newExpense, name: e.target.value })}
              placeholder="e.g., Groceries"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="number"
                value={newExpense.amount}
                onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Due Date
            </label>
            <input
              type="date"
              value={newExpense.dueDate}
              onChange={(e) => setNewExpense({ ...newExpense, dueDate: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-4">
            <input
              type="checkbox"
              id="splitEqually"
              checked={newExpense.splitEqually}
              onChange={(e) =>
                setNewExpense({ ...newExpense, splitEqually: e.target.checked })
              }
              className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
            />
            <label htmlFor="splitEqually" className="text-sm font-medium text-gray-700">
              Split Equally Among All Roommates ({roommateNames.length} people)
            </label>
          </div>

          {!newExpense.splitEqually && (
            <div className="space-y-3 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-medium text-blue-800 mb-2">
                💰 Custom Split — Enter amounts for each person
              </p>
              {roommateNames.map((roommate) => (
                <div key={roommate}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {roommate}'s Share
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="number"
                      value={customSplits[roommate] ?? ""}
                      onChange={(e) =>
                        setCustomSplits({ ...customSplits, [roommate]: e.target.value })
                      }
                      placeholder="0.00"
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
              ))}
              {newExpense.amount && (
                <div className="mt-2 pt-2 border-t border-blue-300">
                  <p className="text-sm text-gray-700">
                    <strong>Total entered:</strong> $
                    {Object.values(customSplits)
                      .reduce((sum, val) => sum + (parseFloat(val) || 0), 0)
                      .toFixed(2)}{" "}
                    {" / $" + parseFloat(newExpense.amount).toFixed(2)}
                  </p>
                  {Math.abs(
                    Object.values(customSplits).reduce(
                      (sum, val) => sum + (parseFloat(val) || 0),
                      0
                    ) - parseFloat(newExpense.amount)
                  ) > 0.01 && (
                    <p className="text-xs text-orange-600 mt-1">
                      ⚠️ Amounts don't match the total
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <button className="w-full bg-gray-100 text-gray-700 rounded-lg py-3 font-medium flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors border-2 border-dashed border-gray-300">
            <Upload className="w-5 h-5" />
            Upload Receipt (Optional)
          </button>

          <button
            onClick={handleAddExpense}
            className="w-full bg-purple-600 text-white rounded-lg py-3 font-medium hover:bg-purple-700 transition-colors"
          >
            Add Expense
          </button>
        </div>
      )}

      {/* Expense List */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-3">All Expenses</h3>
        <div className="space-y-3">
          {expenses.map((expense) => {
            const youPaid = expense.paidBy.includes("You");
            return (
              <div
                key={expense.id}
                className={`bg-white rounded-xl p-4 border shadow-sm ${
                  youPaid || expense.paid
                    ? "border-green-200 bg-green-50"
                    : "border-gray-200"
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900">{expense.name}</h4>
                    <p className="text-sm text-gray-500 mt-1">
                      Total: ${expense.amount} • Due {expense.dueDate}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      expense.paid
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {expense.paid ? "Fully Paid" : "Pending"}
                  </span>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Your Share: ${expense.yourShare.toFixed(2)}
                    {expense.customSplits && (
                      <span className="ml-2 text-xs text-blue-600">(Custom Split)</span>
                    )}
                  </p>
                  {expense.customSplits ? (
                    <div className="space-y-1 mb-2">
                      {expense.splitWith.map((person) => (
                        <div
                          key={person}
                          className="flex items-center justify-between text-xs"
                        >
                          <div
                            className={`flex items-center gap-1 ${
                              expense.paidBy.includes(person)
                                ? "text-green-700"
                                : "text-gray-600"
                            }`}
                          >
                            {expense.paidBy.includes(person) ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              <Clock className="w-3 h-3" />
                            )}
                            <span className="font-medium">{person}</span>
                          </div>
                          <span
                            className={
                              expense.paidBy.includes(person)
                                ? "text-green-700"
                                : "text-gray-700"
                            }
                          >
                            ${expense.customSplits[person].toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {expense.splitWith.map((person) => (
                        <div
                          key={person}
                          className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs ${
                            expense.paidBy.includes(person)
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-200 text-gray-600"
                          }`}
                        >
                          {expense.paidBy.includes(person) ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                          {person}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {youPaid ? (
                  <button
                    onClick={() => handleUndoPaid(expense.id)}
                    className="w-full bg-green-100 text-green-700 rounded-lg py-2 font-medium flex items-center justify-center gap-2 border border-green-200 hover:bg-yellow-50 hover:border-yellow-300 hover:text-yellow-700 transition-colors"
                    title="Click to undo"
                  >
                    <Undo className="w-4 h-4" />
                    Undo Payment
                  </button>
                ) : (
                  <button
                    onClick={() => requestMarkAsPaid(expense.id)}
                    className="w-full bg-purple-600 text-white rounded-lg py-2 font-medium hover:bg-purple-700 transition-colors"
                  >
                    Mark as Paid
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
