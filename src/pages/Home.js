import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useWallet } from '../context/WalletContext';

const Home = () => {
  const [flights, setFlights] = useState([]);
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const { deductAmount } = useWallet(); // Access Wallet Context

  // Load flights on mount
  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    try {
      // Fetch directly from DB based on search
      const res = await axios.get(`http://localhost:5001/api/flights/search?from=${fromCity}&to=${toCity}`);
      setFlights(res.data);
    } catch (err) {
      console.error("Error fetching flights:", err);
    }
  };

  const handleBook = async (flight) => {
    try {
      // Step 1: Check Price (Dynamic Pricing Engine)
      // We must check the price immediately before booking to catch any surge
      const priceRes = await axios.post('http://localhost:5001/api/flights/check-price', { 
        flight_id: flight.flight_id 
      });
      
      const { current_price, surge_applied } = priceRes.data;

      // Step 2: User Confirmation if Surge Applied
      if (surge_applied) {
        const confirmSurge = window.confirm(
          `⚠️ High Demand! The price for this flight has increased by 10% to ₹${current_price}. Do you still want to book?`
        );
        if (!confirmSurge) return;
      } else {
        const confirmBooking = window.confirm(`Confirm booking for ₹${current_price}?`);
        if (!confirmBooking) return;
      }

      // Step 3: Wallet Validation
      const isSolvent = deductAmount(current_price);
      if (!isSolvent) {
        alert("❌ Insufficient Wallet Balance!");
        return;
      }

      // Step 4: Process Booking & Download PDF
      // prompt for name (simple implementation)
      const passengerName = prompt("Enter Passenger Name:", "John Doe");
      if (!passengerName) return;

      const bookingRes = await axios.post('http://localhost:5001/api/bookings/book', {
        passenger_name: passengerName,
        flight_id: flight.flight_id,
        price_paid: current_price
      }, { responseType: 'blob' }); // Important: Expect a file (PDF) response

      // Create a hidden link to auto-download the PDF
      const url = window.URL.createObjectURL(new Blob([bookingRes.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `ticket-${flight.flight_id}.pdf`);
      document.body.appendChild(link);
      link.click();
      
      alert("✅ Booking Successful! Your ticket is downloading.");

    } catch (err) {
      console.error("Booking Error:", err);
      alert("Booking failed. Please try again.");
    }
  };

  return (
    <div className="container mx-auto p-6">
      {/* Search Section */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8 flex gap-4 items-end">
        <div>
          <label className="block text-gray-700 font-bold mb-2">From</label>
          <input 
            type="text" 
            className="border p-2 rounded w-full" 
            placeholder="e.g. Mumbai"
            value={fromCity}
            onChange={(e) => setFromCity(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-gray-700 font-bold mb-2">To</label>
          <input 
            type="text" 
            className="border p-2 rounded w-full" 
            placeholder="e.g. Delhi"
            value={toCity}
            onChange={(e) => setToCity(e.target.value)}
          />
        </div>
        <button 
          onClick={fetchFlights}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-bold"
        >
          Search Flights
        </button>
      </div>

      {/* Flight Grid */}
      <h2 className="text-2xl font-bold mb-4">Available Flights</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {flights.map((flight) => (
          <div key={flight._id} className="bg-white border rounded-lg p-6 shadow hover:shadow-lg transition">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-blue-800">{flight.airline}</h3>
                <p className="text-gray-500 text-sm">{flight.flight_id}</p>
              </div>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                ₹{flight.base_price}
              </span>
            </div>
            
            <div className="flex justify-between items-center mb-6">
              <div className="text-center">
                <p className="text-gray-900 font-semibold">{flight.departure_city}</p>
              </div>
              <div className="text-gray-400">✈️</div>
              <div className="text-center">
                <p className="text-gray-900 font-semibold">{flight.arrival_city}</p>
              </div>
            </div>

            <button 
              onClick={() => handleBook(flight)}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;