import React, { useState } from 'react';

const diets = [
  { value: 'vegan', label: 'Vegan' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'average', label: 'Average' },
  { value: 'meat_heavy', label: 'Meat Heavy' }
];

function CalculatorForm({ setResult }) {
  const [form, setForm] = useState({
    diet: 'average',
    members: 1,
    electricity: '',
    natural_gas: '',
    miles: ''
  });
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:5000/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
      } else {
        setError(data.error || 'Calculation failed.');
      }
    } catch (err) {
      setError('Could not connect to backend.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-md mb-6">
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Diet Type</label>
        <select name="diet" value={form.diet} onChange={handleChange} className="w-full p-2 border rounded">
          {diets.map(d => (
            <option key={d.value} value={d.value}>{d.label}</option>
          ))}
        </select>
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Household Members</label>
        <input type="number" name="members" min="1" value={form.members} onChange={handleChange} className="w-full p-2 border rounded" required />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Electricity Usage (kWh/month)</label>
        <input type="number" name="electricity" min="0" value={form.electricity} onChange={handleChange} className="w-full p-2 border rounded" required />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Natural Gas Usage (therms/month)</label>
        <input type="number" name="natural_gas" min="0" value={form.natural_gas} onChange={handleChange} className="w-full p-2 border rounded" required />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Miles Driven (per month)</label>
        <input type="number" name="miles" min="0" value={form.miles} onChange={handleChange} className="w-full p-2 border rounded" required />
      </div>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full font-bold">Calculate</button>
    </form>
  );
}

export default CalculatorForm;
