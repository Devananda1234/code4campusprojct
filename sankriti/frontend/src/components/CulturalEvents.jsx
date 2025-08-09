import React, { useEffect, useState } from "react";
import axios from "axios";

const CulturalEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/events/cultural") // Replace with your actual API
      .then((res) => {
        setEvents(res.data); // Assuming res.data is an array of events
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load events. Please try again later.");
        setLoading(false);
      });
  }, []);

  const handleRegister = (eventId) => {
    alert(`Register clicked for event ID: ${eventId}`);
    // TODO: Implement registration flow
  };

  if (loading) return <p>Loading events...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="container my-4">
      <h2>Cultural Events</h2>
      {events.length === 0 ? (
        <p>No cultural events available currently.</p>
      ) : (
        <div className="row">
          {events.map((event) => (
            <div className="col-md-6 mb-4" key={event._id || event.id}>
              <div className="card">
                <img
                  src={event.imageUrl}
                  className="card-img-top"
                  alt={event.title}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{event.title}</h5>
                  <p className="card-text">{event.details}</p>
                  <p className="card-text">
                    <strong>Club:</strong> {event.club}
                  </p>
                  <p className="card-text">
                    <strong>Contact:</strong> {event.contact}
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleRegister(event._id || event.id)}
                  >
                    Register
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CulturalEvents;
