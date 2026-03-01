import React, { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");
  const [fees, setFees] = useState([]);
  const [expenses, setExpenses] = useState([]);

  const addFee = (fee) => {
    setFees([...fees, fee]);
  };

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const totalFees = fees.reduce((sum, f) => sum + Number(f.amount), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <div className="container">
      <div className="sidebar">
        <h2>🏫 School Accounting</h2>
        <button onClick={() => setPage("dashboard")}>Dashboard</button>
        <button onClick={() => setPage("fee")}>Fee Entry</button>
        <button onClick={() => setPage("expense")}>Expense Entry</button>
        <button onClick={() => setPage("reports")}>Reports</button>
      </div>

      <div className="content">
        {page === "dashboard" && (
          <div>
            <h1>Dashboard</h1>
            <div className="cards">
              <div className="card">Total Fees: ₹{totalFees}</div>
              <div className="card">Total Expenses: ₹{totalExpenses}</div>
              <div className="card">
                Net Balance: ₹{totalFees - totalExpenses}
              </div>
            </div>
          </div>
        )}

        {page === "fee" && <FeeForm addFee={addFee} />}

        {page === "expense" && <ExpenseForm addExpense={addExpense} />}

        {page === "reports" && (
          <div>
            <h1>Reports</h1>
            <h3>Fee Records</h3>
            <ul>
              {fees.map((f, i) => (
                <li key={i}>
                  {f.student} - ₹{f.amount}
                </li>
              ))}
            </ul>

            <h3>Expense Records</h3>
            <ul>
              {expenses.map((e, i) => (
                <li key={i}>
                  {e.category} - ₹{e.amount}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function FeeForm({ addFee }) {
  const [student, setStudent] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addFee({ student, amount });
    setStudent("");
    setAmount("");
  };

  return (
    <div>
      <h1>Fee Entry</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={student}
          onChange={(e) => setStudent(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <button type="submit">Add Fee</button>
      </form>
    </div>
  );
}

function ExpenseForm({ addExpense }) {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addExpense({ category, amount });
    setCategory("");
    setAmount("");
  };

  return (
    <div>
      <h1>Expense Entry</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Expense Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
}

export default App;