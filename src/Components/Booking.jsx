import React, { useState } from "react";

const Booking = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [checkIn, setCheckIn] = useState("");

  const handleBooking = () => {
    alert(`Booking Confirmed!\nName: ${name}\nMobile: ${mobile}\nCheck-in: ${checkIn}\nPrice: ₹750\nHours: 24`);
  };

  return (
    <div style={{ backgroundColor: "#f0f8ff", minHeight: "50vh", paddingTop: "40px", paddingBottom: "16px" }}>
      <div className="container">

        <h2 className="text-center mb-4" style={{ color: "#0d6efd" }}>Booking Form</h2>

        <div className="row justify-content-center g-3">

          {/* Name Card */}
          <div className="col-md-4">
            <div className="card p-3" style={{ backgroundColor: "#e3f2fd", borderRadius: "10px" }}>
              <label className="form-label">Name</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          {/* Mobile Card */}
          <div className="col-md-4">
            <div className="card p-3" style={{ backgroundColor: "#e3f2fd", borderRadius: "10px" }}>
              <label className="form-label">Mobile No</label>
              <input 
                type="tel" 
                className="form-control" 
                placeholder="Enter mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>
          </div>

          {/* Check-in Date Card */}
          <div className="col-md-4">
            <div className="card p-3" style={{ backgroundColor: "#e3f2fd", borderRadius: "10px" }}>
              <label className="form-label">Check-in Date</label>
              <input 
                type="date" 
                className="form-control"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
          </div>

          {/* Price Card */}
          <div className="col-md-4">
            <div className="card p-3" style={{ backgroundColor: "#cfe2ff", borderRadius: "10px" }}>
              <label className="form-label">Price</label>
              <input type="text" className="form-control" value="₹750" readOnly />
            </div>
          </div>

          {/* Hours Card */}
          <div className="col-md-4">
            <div className="card p-3" style={{ backgroundColor: "#cfe2ff", borderRadius: "10px" }}>
              <label className="form-label">Hours</label>
              <input type="text" className="form-control" value="24 Hours" readOnly />
            </div>
          </div>

          {/* Confirm Booking Button */}
          <div className="col-12 text-center mt-4">
            <button className="btn btn-primary btn-lg px-5" onClick={handleBooking}>
              Confirm Booking
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Booking;
