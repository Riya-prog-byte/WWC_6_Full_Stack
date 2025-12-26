import { deleteEvent } from "../services/eventService";

function EventList({ events, onEdit, refresh }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Event List</h2>

      {events.length === 0 && (
        <p className="text-gray-500">No events found</p>
      )}

      {events.map((event) => (
        <div
          key={event.id}
          className="border rounded-lg p-4 mb-4 bg-gray-50"
        >
          <h3 className="text-lg font-bold text-blue-600">
            {event.name}
          </h3>

          <p><b>Venue:</b> {event.venue}</p>
          <p><b>Date:</b> {event.date}</p>
          <p>{event.description}</p>

          <div className="flex gap-3 mt-3">
            <button
              className="px-3 py-1 bg-yellow-500 text-white rounded"
              onClick={() => onEdit(event)}
            >
              Edit
            </button>

            <button
              className="px-3 py-1 bg-red-500 text-white rounded"
              onClick={() => deleteEvent(event.id).then(refresh)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default EventList;
