import { useState, useEffect } from "react";
import PaymentCalendar from "./PaymentCalendar";
import "./App.css";
import Chatbot from "./Chatbot";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const [showDashboard, setShowDashboard] = useState(
    !!localStorage.getItem("token")
  );

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const [dashboardData, setDashboardData] = useState(null);
  const [payments, setPayments] = useState([]);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [editingPaymentId, setEditingPaymentId] = useState(null);

  // FINANCIAL ANALYSIS STATES
  const [financialAnalysis, setFinancialAnalysis] = useState(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  // GEMINI AI STATES
const [aiRecommendations, setAiRecommendations] = useState("");
const [aiLoading, setAiLoading] = useState(false);
const [aiError, setAiError] = useState("");
// EXPENSE PREDICTION STATES
const [expensePrediction, setExpensePrediction] = useState(null);
const [predictionLoading, setPredictionLoading] = useState(false);
const [predictionError, setPredictionError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [paymentData, setPaymentData] = useState({
    title: "",
    category: "EMI",
    amount: "",
    dueDate: "",
    notes: "",
  });

  // LOGIN AND REGISTER FORM CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // LOGIN AND REGISTER
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      if (isLogin) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setUser(data.user);
        setShowDashboard(true);

        alert("Login Successful! Welcome " + data.user.name);
      } else {
        alert("Registration Successful! Please Login.");

        setIsLogin(true);

        setFormData({
          name: "",
          email: formData.email,
          password: "",
        });
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // LOAD DASHBOARD DATA
  const loadDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Dashboard loading failed");
      }

      setDashboardData(data);
    } catch (error) {
      alert(error.message);
    }
  };

  // LOAD PAYMENTS
  const loadPayments = async () => {
    try {
      setPaymentLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/payments",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load payments");
      }

      setPayments(Array.isArray(data) ? data : []);
    } catch (error) {
      alert(error.message);
    } finally {
      setPaymentLoading(false);
    }
  };
  // LOAD EXPENSE PREDICTION
const loadExpensePrediction = async () => {
  try {
    setPredictionLoading(true);
    setPredictionError("");

    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/prediction",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Expense prediction loading failed"
      );
    }

    setExpensePrediction(data.prediction);
  } catch (error) {
    console.error("Expense Prediction Error:", error);
    setPredictionError(error.message);
  } finally {
    setPredictionLoading(false);
  }
};

  // LOAD FINANCIAL ANALYSIS
  // LOAD GEMINI AI RECOMMENDATIONS
const loadAIRecommendations = async () => {
  try {
    setAiLoading(true);
    setAiError("");

    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/ai/recommendations",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "AI recommendations loading failed"
      );
    }

    setAiRecommendations(data.recommendations);
  } catch (error) {
    console.error("Gemini AI Error:", error);
    setAiError(error.message);
  } finally {
    setAiLoading(false);
  }
};
  const loadFinancialAnalysis = async () => {
    try {
      setAnalysisLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/analysis",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Financial analysis loading failed"
        );
      }

      setFinancialAnalysis(data.analysis);
    } catch (error) {
      console.error("Financial Analysis Error:", error);
      alert(error.message);
    } finally {
      setAnalysisLoading(false);
    }
  };

  // LOAD PAYMENTS AND ANALYSIS AUTOMATICALLY
  useEffect(() => {
    if (showDashboard) {
      loadPayments();
      loadFinancialAnalysis();
    }
  }, [showDashboard]);

  // PAYMENT FORM CHANGE
  const handlePaymentChange = (e) => {
    setPaymentData({
      ...paymentData,
      [e.target.name]: e.target.value,
    });
  };

  // RESET PAYMENT FORM
  const resetPaymentForm = () => {
    setEditingPaymentId(null);

    setPaymentData({
      title: "",
      category: "EMI",
      amount: "",
      dueDate: "",
      notes: "",
    });
  };

  // ADD PAYMENT
  const addPayment = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/payments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...paymentData,
            amount: Number(paymentData.amount),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add payment");
      }

      alert("Payment added successfully!");

      resetPaymentForm();
      await loadPayments();
      await loadFinancialAnalysis();
    } catch (error) {
      alert(error.message);
    }
  };

  // EDIT PAYMENT
  const editPayment = (payment) => {
    setEditingPaymentId(payment._id);

    setPaymentData({
      title: payment.title,
      category: payment.category,
      amount: payment.amount,
      dueDate: payment.dueDate
        ? payment.dueDate.split("T")[0]
        : "",
      notes: payment.notes || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // UPDATE PAYMENT
  const updatePayment = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/payments/${editingPaymentId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...paymentData,
            amount: Number(paymentData.amount),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      alert("Payment updated successfully!");

      resetPaymentForm();
      await loadPayments();
      await loadFinancialAnalysis();
    } catch (error) {
      alert(error.message);
    }
  };

  // MARK PAYMENT AS PAID
  const markAsPaid = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/payments/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: "Paid",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      alert("Payment marked as Paid!");

      await loadPayments();
      await loadFinancialAnalysis();
    } catch (error) {
      alert(error.message);
    }
  };

  // DELETE PAYMENT
  const deletePayment = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this payment?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/payments/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      alert("Payment deleted successfully!");

      if (editingPaymentId === id) {
        resetPaymentForm();
      }

      await loadPayments();
      await loadFinancialAnalysis();
    } catch (error) {
      alert(error.message);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setDashboardData(null);
    setPayments([]);
    setFinancialAnalysis(null);
    setShowDashboard(false);
    setIsLogin(true);
    resetPaymentForm();

    alert("Logged out successfully!");
  };

  // PAYMENT SUMMARY
  const totalPayments = payments.reduce(
    (total, payment) => total + Number(payment.amount || 0),
    0
  );

  const pendingPayments = payments.filter(
    (payment) => payment.status === "Pending"
  ).length;

  const paidPayments = payments.filter(
    (payment) => payment.status === "Paid"
  ).length;

  const overduePayments = payments.filter(
    (payment) => payment.status === "Overdue"
  ).length;

  // MONTHLY REPORT CALCULATIONS
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyPayments = payments.filter((payment) => {
    const date = new Date(payment.dueDate);

    return (
      date.getMonth() === currentMonth &&
      date.getFullYear() === currentYear
    );
  });

  const monthlyTotal = monthlyPayments.reduce(
    (sum, payment) => sum + Number(payment.amount || 0),
    0
  );

  const monthlyPaid = monthlyPayments
    .filter((payment) => payment.status === "Paid")
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  const monthlyPending = monthlyPayments
    .filter((payment) => payment.status === "Pending")
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  const monthlyOverdue = monthlyPayments
    .filter((payment) => payment.status === "Overdue")
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  // UPCOMING PAYMENTS
  const upcomingPayments = payments
    .filter((payment) => {
      if (!payment.dueDate || payment.status === "Paid") {
        return false;
      }

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const dueDate = new Date(payment.dueDate);
      dueDate.setHours(0, 0, 0, 0);

      return dueDate >= today;
    })
    .sort(
      (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
    );

  // PAYMENT REMINDERS
  const reminderPayments = payments
    .filter((payment) => {
      return payment.status !== "Paid" && payment.dueDate;
    })
    .sort(
      (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
    );

  // PAYMENT HISTORY
  const paymentHistory = payments.filter(
    (payment) => payment.status === "Paid"
  );

  // DASHBOARD PAGE
  if (showDashboard) {
    return (
      <div className="app-container">
        <div className="login-card">

          <div className="logo">
            <span>💰</span>
          </div>

          <h1>Smart Finance</h1>

          <p className="subtitle">
            Smart Financial Reminder and Payment Management System
          </p>

          <h2>Welcome, {user?.name || "User"}!</h2>

          <p className="description">
            Your personal financial management dashboard.
          </p>

          {/* DASHBOARD MENU */}
          <div className="dashboard-menu">
            <div className="dashboard-item">
              <h3>💵 Income & Expenses</h3>
              <p>Manage your income and expenses.</p>
            </div>

            <div className="dashboard-item">
              <h3>📅 Upcoming Payments</h3>
              <p>View your upcoming financial commitments.</p>
            </div>

            <div className="dashboard-item">
              <h3>⏳ Pending Payments</h3>
              <p>Track payments that are still pending.</p>
            </div>

            <div className="dashboard-item">
              <h3>📋 Payment History</h3>
              <p>View your previous payment records.</p>
            </div>
          </div>

          {/* PAYMENT SUMMARY */}
          <h2>💰 Payment Summary</h2>

          <div className="dashboard-menu">
            <div className="dashboard-item">
              <h3>Total Amount</h3>
              <p>₹{totalPayments.toLocaleString("en-IN")}</p>
            </div>

            <div className="dashboard-item">
              <h3>⏳ Pending</h3>
              <p>{pendingPayments}</p>
            </div>

            <div className="dashboard-item">
              <h3>✅ Paid</h3>
              <p>{paidPayments}</p>
            </div>

            <div className="dashboard-item">
              <h3>⚠️ Overdue</h3>
              <p>{overduePayments}</p>
            </div>
          </div>

          {/* AI FINANCIAL ANALYSIS */}
          <h2>🤖 Financial Analysis</h2>

          <button
            className="submit-btn"
            onClick={loadFinancialAnalysis}
            disabled={analysisLoading}
          >
            {analysisLoading
              ? "Analysing..."
              : "Refresh Financial Analysis"}
          </button>

          {analysisLoading && (
            <p>Please wait. Analysing your payment records...</p>
          )}

          {!analysisLoading && financialAnalysis && (
            <div className="dashboard-menu">

              <div className="dashboard-item">
                <h3>Total Recorded Payments</h3>
                <p>
                  ₹
                  {Number(
                    financialAnalysis.totalPayments || 0
                  ).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="dashboard-item">
                <h3>✅ Total Paid Amount</h3>
                <p>
                  ₹
                  {Number(
                    financialAnalysis.totalPaid || 0
                  ).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="dashboard-item">
                <h3>⏳ Total Pending Amount</h3>
                <p>
                  ₹
                  {Number(
                    financialAnalysis.totalPending || 0
                  ).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="dashboard-item">
                <h3>🔴 Total Overdue Amount</h3>
                <p>
                  ₹
                  {Number(
                    financialAnalysis.totalOverdue || 0
                  ).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="dashboard-item">
                <h3>📊 Payment Status Overview</h3>
                <p>Paid: {financialAnalysis.paidCount || 0}</p>
                <p>Pending: {financialAnalysis.pendingCount || 0}</p>
                <p>Overdue: {financialAnalysis.overdueCount || 0}</p>
              </div>

              {financialAnalysis.highestCategory && (
                <div className="dashboard-item">
                  <h3>📌 Highest Payment Category</h3>
                  <p>
                    {financialAnalysis.highestCategory.name}
                  </p>
                  <p>
                    ₹
                    {Number(
                      financialAnalysis.highestCategory.amount || 0
                    ).toLocaleString("en-IN")}
                  </p>
                </div>
              )}

              <div className="dashboard-item">
                <h3>💡 Financial Suggestions</h3>

                {financialAnalysis.suggestions?.length > 0 ? (
                  financialAnalysis.suggestions.map(
                    (suggestion, index) => (
                      <p key={index}>
                        {index + 1}. {suggestion}
                      </p>
                    )
                  )
                ) : (
                  <p>No suggestions available.</p>
                )}
              </div>

            </div>
          )}

          {!analysisLoading && !financialAnalysis && (
            <p>Financial analysis is not available yet.</p>
          )}
          {/* EXPENSE PREDICTION */}
<h2>📈 Expense Prediction</h2>

<p>
  Predict your estimated monthly expenses based on your
  existing payment records.
</p>

<button
  className="submit-btn"
  onClick={loadExpensePrediction}
  disabled={predictionLoading}
>
  {predictionLoading
    ? "Predicting..."
    : "Predict Next Month's Expenses"}
</button>

{predictionError && (
  <p style={{ color: "red" }}>
    {predictionError}
  </p>
)}

{expensePrediction && (
  <div className="dashboard-menu">
    <div className="dashboard-item">
      <h3>📈 Estimated Monthly Expenses</h3>

      <p>
        ₹
        {Number(
          expensePrediction.predictedExpense || 0
        ).toLocaleString("en-IN")}
      </p>
    </div>

    <div className="dashboard-item">
      <h3>📊 Months Analysed</h3>

      <p>
        {expensePrediction.monthsAnalyzed || 0}
      </p>
    </div>

    <div className="dashboard-item">
      <h3>💡 Prediction Message</h3>

      <p>{expensePrediction.message}</p>

      <p>{expensePrediction.suggestion}</p>
    </div>
  </div>
)}
          {/* GEMINI AI RECOMMENDATIONS */}
<h2>🤖 Gemini AI Recommendations</h2>

<button
  className="submit-btn"
  onClick={loadAIRecommendations}
  disabled={aiLoading}
>
  {aiLoading ? "Generating AI Suggestions..." : "Get AI Recommendations"}
</button>

{aiLoading && (
  <p>Gemini AI is analysing your payment records...</p>
)}

{aiError && (
  <p style={{ color: "red" }}>{aiError}</p>
)}

{aiRecommendations && (
  <div className="dashboard-item">
    <h3>💡 Your Personalised Financial Suggestions</h3>
    <p style={{ whiteSpace: "pre-line" }}>
      {aiRecommendations}
    </p>
  </div>
)}
{/* AI CHATBOT */}
<Chatbot />

          {/* MONTHLY FINANCIAL REPORT */}
          <h2>📊 Monthly Financial Report</h2>

          <p>
            Report for{" "}
            {new Date().toLocaleString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </p>

          <div className="dashboard-item">
            <h3>Total Monthly Payments</h3>
            <p>₹{monthlyTotal.toLocaleString("en-IN")}</p>
          </div>

          <div className="dashboard-item">
            <h3>✅ Paid Amount</h3>
            <p>₹{monthlyPaid.toLocaleString("en-IN")}</p>
          </div>

          <div className="dashboard-item">
            <h3>⏳ Pending Amount</h3>
            <p>₹{monthlyPending.toLocaleString("en-IN")}</p>
          </div>

          <div className="dashboard-item">
            <h3>🔴 Overdue Amount</h3>
            <p>₹{monthlyOverdue.toLocaleString("en-IN")}</p>
          </div>

          {/* PAYMENT REMINDERS */}
          <h2>🔔 Payment Reminders</h2>

          {reminderPayments.length === 0 ? (
            <p>No pending reminders. All payments are clear! 🎉</p>
          ) : (
            reminderPayments.map((payment) => {
              const today = new Date();
              today.setHours(0, 0, 0, 0);

              const dueDate = new Date(payment.dueDate);
              dueDate.setHours(0, 0, 0, 0);

              const daysLeft = Math.round(
                (dueDate - today) / (1000 * 60 * 60 * 24)
              );

              let reminder = "";

              if (daysLeft < 0) {
                reminder = "🔴 Overdue Payment";
              } else if (daysLeft === 0) {
                reminder = "🟠 Due Today";
              } else if (daysLeft === 1) {
                reminder = "🟡 Due Tomorrow";
              } else {
                reminder = `🟢 Due in ${daysLeft} days`;
              }

              return (
                <div className="dashboard-item" key={payment._id}>
                  <h3>{payment.title}</h3>
                  <p>Amount: ₹{payment.amount}</p>
                  <p>
                    Due Date:{" "}
                    {dueDate.toLocaleDateString("en-IN")}
                  </p>
                  <strong>{reminder}</strong>
                </div>
              );
            })
          )}

          {/* ADD / EDIT PAYMENT FORM */}
          <h2>
            {editingPaymentId
              ? "✏️ Edit Payment"
              : "➕ Add New Payment"}
          </h2>

          <form onSubmit={editingPaymentId ? updatePayment : addPayment}>
            <div className="input-group">
              <label>Payment Title</label>
              <input
                type="text"
                name="title"
                placeholder="Example: Monthly EMI"
                value={paymentData.title}
                onChange={handlePaymentChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Category</label>
              <select
                name="category"
                value={paymentData.category}
                onChange={handlePaymentChange}
                required
              >
                <option value="EMI">EMI</option>
                <option value="Kuri">Kuri</option>
                <option value="Insurance">Insurance</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Utility Bill">Utility Bill</option>
                <option value="FD Renewal">FD Renewal</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="input-group">
              <label>Amount (₹)</label>
              <input
                type="number"
                name="amount"
                placeholder="Enter amount"
                min="0.01"
                step="0.01"
                value={paymentData.amount}
                onChange={handlePaymentChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={paymentData.dueDate}
                onChange={handlePaymentChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Notes</label>
              <input
                type="text"
                name="notes"
                placeholder="Optional notes"
                value={paymentData.notes}
                onChange={handlePaymentChange}
              />
            </div>

            <button type="submit" className="submit-btn">
              {editingPaymentId
                ? "Update Payment"
                : "Add Payment"}
            </button>

            {editingPaymentId && (
              <button
                type="button"
                className="submit-btn"
                onClick={resetPaymentForm}
                style={{ marginTop: "10px" }}
              >
                Cancel Edit
              </button>
            )}
          </form>

          {/* MY PAYMENTS */}
          <h2>📋 My Payments</h2>

          <button
            className="submit-btn"
            onClick={() => {
              loadPayments();
              loadFinancialAnalysis();
            }}
            disabled={paymentLoading || analysisLoading}
          >
            {paymentLoading ? "Loading..." : "Refresh Payments"}
          </button>

          {payments.length === 0 && !paymentLoading && (
            <p className="description">
              No payments found. Add your first payment!
            </p>
          )}

          {payments.map((payment) => (
            <div
              className="dashboard-item"
              key={payment._id}
              style={{ marginTop: "15px", textAlign: "left" }}
            >
              <h3>{payment.title}</h3>

              <p>Category: {payment.category}</p>

              <p>
                Amount: ₹
                {Number(payment.amount).toLocaleString("en-IN")}
              </p>

              <p>
                Due Date:{" "}
                {new Date(payment.dueDate).toLocaleDateString("en-IN")}
              </p>

              <p>
                Status: <strong>{payment.status}</strong>
              </p>

              {payment.notes && <p>Notes: {payment.notes}</p>}

              <button
                className="submit-btn"
                type="button"
                onClick={() => editPayment(payment)}
                style={{ marginTop: "10px" }}
              >
                ✏️ Edit Payment
              </button>

              {payment.status !== "Paid" && (
                <button
                  className="submit-btn"
                  type="button"
                  onClick={() => markAsPaid(payment._id)}
                  style={{ marginTop: "10px" }}
                >
                  Mark as Paid
                </button>
              )}

              <button
                className="submit-btn"
                type="button"
                onClick={() => deletePayment(payment._id)}
                style={{ marginTop: "10px" }}
              >
                Delete Payment
              </button>
            </div>
          ))}

          {/* UPCOMING PAYMENTS */}
          <h2>🔔 Upcoming Payments</h2>

          {upcomingPayments.length === 0 ? (
            <p>No upcoming payments.</p>
          ) : (
            upcomingPayments.map((payment) => (
              <div className="dashboard-item" key={payment._id}>
                <h3>{payment.title}</h3>
                <p>Amount: ₹{payment.amount}</p>
                <p>
                  Due Date:{" "}
                  {new Date(payment.dueDate).toLocaleDateString("en-IN")}
                </p>
                <p>Status: {payment.status}</p>
              </div>
            ))
          )}

          {/* PAYMENT HISTORY */}
          <h2>📋 Payment History</h2>

          {paymentHistory.length === 0 ? (
            <p>No payment history available.</p>
          ) : (
            paymentHistory.map((payment) => (
              <div className="dashboard-item" key={payment._id}>
                <h3>{payment.title}</h3>
                <p>Category: {payment.category}</p>
                <p>Amount: ₹{payment.amount}</p>
                <p>Status: ✅ Paid</p>
              </div>
            ))
          )}

          {/* PAYMENT CALENDAR */}
          <PaymentCalendar payments={payments} />

          {/* DASHBOARD API */}
          <h2>Dashboard API</h2>

          <button className="submit-btn" onClick={loadDashboard}>
            Load Dashboard Data
          </button>

          {dashboardData && (
            <div className="dashboard-result">
              <h3>{dashboardData.message}</h3>
              <p>User ID: {dashboardData.userId}</p>
            </div>
          )}

          {/* LOGOUT */}
          <button
            className="submit-btn"
            onClick={handleLogout}
            style={{ marginTop: "20px" }}
          >
            Logout
          </button>

          <div className="footer">Smart Finance © 2026</div>
        </div>
      </div>
    );
  }

  // LOGIN / REGISTER PAGE
  return (
    <div className="app-container">
      <div className="login-card">
        <div className="logo">
          <span>💰</span>
        </div>

        <h1>Smart Finance</h1>

        <p className="subtitle">
          Smart Financial Reminder and Payment Management System
        </p>

        <div className="tabs">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>

        <p className="description">
          {isLogin
            ? "Login to manage your financial commitments."
            : "Register to start managing your payments."}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isLogin
              ? "Login"
              : "Create Account"}
          </button>
        </form>

        <p className="switch-text">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Register" : " Login"}
          </span>
        </p>

        <div className="footer">Smart Finance © 2026</div>
      </div>
    </div>
  );
}

export default App;