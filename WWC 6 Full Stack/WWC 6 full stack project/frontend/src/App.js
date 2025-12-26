import { useEffect, useState } from "react";
import EventForm from "./components/EventForm";
import EventList from "./components/EventList";
import {
  getEvents,
  getSortedEvents,
  getPagedEvents,
} from "./services/eventService";

function App() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const loadEvents = () => {
    getEvents().then((res) => setEvents(res.data));
  };

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Event Management System
        </h1>

        <EventForm
          selectedEvent={selectedEvent}
          refresh={loadEvents}
        />

        <EventList
          events={events}
          onEdit={setSelectedEvent}
          refresh={loadEvents}
        />

        <div className="flex justify-center gap-4 mt-6">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded"
            onClick={() =>
              getSortedEvents("name").then((res) =>
                setEvents(res.data)
              )
            }
          >
            Sort by Name
          </button>

          <button
            className="px-4 py-2 bg-purple-600 text-white rounded"
            onClick={() =>
              getPagedEvents(0, 3).then((res) =>
                setEvents(res.data.content)
              )
            }
          >
            Page 1
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
