import { useState } from 'react';
import SidebarLayout from '../components/layouts/SidebarLayout';
import { InputField } from '../components/InputField/InputField';
import Button from '../components/Button/Button';

export default function CreateDevice() {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Device created:', formData);
    setFormData({ name: '', type: '' });
  };

  return (
    <SidebarLayout>
      <div className="max-w-xl mx-auto p-6 mt-20 bg-white shadow rounded">
        <h1 className="text-2xl font-bold mb-6">Create New Device</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="Device Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <div>
            <label className="block text-sm font-medium mb-1">
              Device Type
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full border px-1 py-2 rounded"
              required
            >
              <option value="" disabled>
                Select device type
              </option>
              <option value="sensor">Sensor</option>
              <option value="appliance">Appliance</option>
              <option value="meter">Meter</option>
            </select>
          </div>
          <Button type="submit"> Create Device</Button>
        </form>
      </div>
    </SidebarLayout>
  );
}
