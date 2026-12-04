import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function PaymentCalendar({ payments = [] }) {
    const [selectedDate, setSelectedDate] = useState(new Date());

    const getDateKey = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const selectedPayments = payments.filter((payment) => {
        return payment.dueDate?.slice(0, 10) === getDateKey(selectedDate);
    });

    return (
        <div className="payment-calendar">
            <h2>📅 Payment Calendar</h2>

            <Calendar
                onChange={setSelectedDate}
                value={selectedDate}
                tileContent={({ date, view }) => {
                    if (view !== "month") return null;

                    const hasPayment = payments.some(
                        (payment) =>
                            payment.dueDate?.slice(0, 10) === getDateKey(date)
                    );

                    return hasPayment ? (
                        <span style={{ color: "blue" }}> ● </span>
                    ) : null;
                }}
            />

            <h3>Payments on {selectedDate.toDateString()}</h3>

            {selectedPayments.length === 0 ? (
                <p>No payments on this date.</p>
            ) : (
                selectedPayments.map((payment) => (
                    <div key={payment._id}>
                        <p><strong>{payment.title}</strong></p>
                        <p>Amount: ₹{payment.amount}</p>
                        <p>Category: {payment.category}</p>
                        <p>Status: {payment.status}</p>
                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default PaymentCalendar;