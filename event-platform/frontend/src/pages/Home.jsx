import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Home() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = () => {
    axios.get('http://localhost:5000/api/events')
      .then(res => setEvents(res.data));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      axios.delete(`http://localhost:5000/api/events/${id}`)
        .then(() => {
          alert('Event Deleted');
          fetchEvents(); // refresh list
        });
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">🎉 Upcoming Events</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map(event => (
          <div key={event._id} className="bg-white border border-gray-300 shadow-md rounded-lg p-5 hover:shadow-xl transition">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">{event.title}</h2>
            <p className="text-gray-600 mb-1">{event.description}</p>
            <p className="text-sm text-gray-500">{event.date} , {event.location}</p>

            <div className="mt-4 flex gap-4">
              <button
                to={`/edit/${event._id}`}
                className="bg-yellow-400 text-black px-4 py-1 rounded hover:bg-yellow-500 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(event._id)}
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
