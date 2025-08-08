import { useState } from 'react';
import axios from 'axios';

function CreateEvent() {
  const [form, setForm] = useState({ title: '', description: '', date: '', location: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/events', form).then(() => {
      alert('Event Created');
    });
  };

  return (
    <form className="p-6" onSubmit={handleSubmit}>
      <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Title" className="block mb-2" />
      <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Description" className="block mb-2" />
      <input value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} placeholder="Date" className="block mb-2" />
      <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="Location" className="block mb-2" />
      <button className="bg-blue-500 text-white px-4 py-2">Create Event</button>
    </form>
  );
}

export default CreateEvent;
