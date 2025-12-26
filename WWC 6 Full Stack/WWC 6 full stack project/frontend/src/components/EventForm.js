import { useState, useEffect } from "react";
import { addEvent, updateEvent } from "../services/eventService";

function EventForm({ selectedEvent, refresh }) {
  const [event, setEvent] = useState({
    name: "",
    venue: "",
    date: "",
    description: "",
  });

  useEffect(() => {
    if (selectedEvent) {
      setEvent(selectedEvent);
    }
  }, [selectedEvent]);

  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (event.id) {
      updateEvent(event.id, event).then(refresh);
    } else {
      addEvent(event).then(refresh);
    }

    setEvent({
      name: "",
      venue: "",
      date: "",
      description: "",
    });
  };

  return (
    <form className="bg-gray-50 p-4 rounded-lg shadow mb-6" onSubmit={handleSubmit}>
      <h2 className="text-xl font-semibold mb-3">
        {event.id ? "Update Event" : "Add Event"}
      </h2>

      <input
        className="border p-2 rounded w-full mb-2"
        name="name"
        placeholder="Event Name"
        value={event.name}
        onChange={handleChange}
      />

      <input
        className="border p-2 rounded w-full mb-2"
        name="venue"
        placeholder="Venue"
        value={event.venue}
        onChange={handleChange}
      />

      <input
        className="border p-2 rounded w-full mb-2"
        name="date"
        placeholder="Date"
        value={event.date}
        onChange={handleChange}
      />

      <input
        className="border p-2 rounded w-full mb-3"
        name="description"
        placeholder="Description"
        value={event.description}
        onChange={handleChange}
      />

      <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">
        Save Event
      </button>
    </form>
  );
}

export default EventForm;
