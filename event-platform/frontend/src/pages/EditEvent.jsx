import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function EditEvent() {
  const { id } = useParams(); // get :id from URL
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    location: ''
  });

  // Fetch existing event details
  useEffect(() => {
    axios.get(`http://localhost:5000/api/events/${id}`)
      .then(res => {
        setForm(res.data);
      })
      .catch(err => {
        alert('Error fetching event');
        console.error(err);
      });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/api/events/${id}`, form)
      .then(() => {
        alert('Event Updated');
        navigate('/');
      })
      .catch(err => {
        alert('Failed to update');
        console.error(err);
      });
  };

  return (
    <form className="p-6 max-w-xl mx-auto" onSubmit={handleSubmit}>
      <h1 className="text-2xl font-bold mb-4">Edit Event</h1>

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        className="block w-full border p-2 mb-3"
      />
      <input
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        className="block w-full border p-2 mb-3"
      />
      <input
        name="date"
        value={form.date}
        onChange={handleChange}
        placeholder="Date"
        className="block w-full border p-2 mb-3"
      />
      <input
        name="location"
        value={form.location}
        onChange={handleChange}
        placeholder="Location"
        className="block w-full border p-2 mb-3"
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Update Event
      </button>
    </form>
  );
}

export default EditEvent;
