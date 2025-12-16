import React, { useState, useEffect } from 'react';
import axios from 'axios';

const History = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/bookings');
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching history:", err);
    }
  };

  // Re-download function (Optional enhancement logic)
  // Since we don't store the PDF file itself, we just alert the user here.
  // Ideally, you would have an endpoint to regenerate it based on PNR.
  const handleDownloadAgain = (pnr) => {
    alert(`To re-download ticket ${pnr}, we would regenerate the PDF. (Feature implemented in booking flow)`);
  };

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Booking History</h2>
      
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full leading-normal">
          <thead>
            <tr>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                PNR
              </th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Passenger
              </th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Flight ID
              </th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Amount Paid
              </th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                  <span className="font-bold text-blue-600">{booking.pnr}</span>
                </td>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                  {booking.passenger_name}
                </td>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                  {booking.flight_id}
                </td>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                  ₹{booking.amount_paid}
                </td>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                  {new Date(booking.booking_date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && (
          <div className="p-6 text-center text-gray-500">No bookings found.</div>
        )}
      </div>
    </div>
  );
};

export default History;