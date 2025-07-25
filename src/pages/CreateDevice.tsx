import { useState } from 'react';
import SidebarLayout from '../components/layouts/SidebarLayout';
import { InputField } from '../components/InputField/InputField';
import Button from '../components/Button/Button';
import { createDevice } from '../services/deviceService';
import { deviceSchema } from '../schemas/validation/deviceSchema';

export default function CreateDevice() {
  const [formData, setFormData] = useState({ name: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{
    [key: string]: string;
  }>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setValidationErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const { error: joiError } = deviceSchema.validate(formData, {
      abortEarly: false,
    });

    if (joiError) {
      const fieldErrors: { [key: string]: string } = {};
      joiError.details.forEach((detail) => {
        if (detail.path[0]) {
          fieldErrors[detail.path[0] as string] = detail.message;
        }
      });
      setValidationErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      await createDevice(formData);
      setSuccess(true);
      setFormData({ name: '', type: '' });
      setValidationErrors({});
    } catch (err) {
      setError('Failed to create device');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SidebarLayout>
      <div className="max-w-xl mx-auto p-6 mt-20 bg-white shadow rounded">
        <h1 className="text-2xl font-bold mb-6">Create New Device</h1>

        {success && (
          <p className="text-green-600 mb-4">Device created successfully!</p>
        )}
        {error && <p className="text-red-600 mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="Device Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={validationErrors.name}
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
            >
              <option value="" disabled>
                Select device type
              </option>
              <option value="sensor">Sensor</option>
              <option value="appliance">Appliance</option>
              <option value="meter">Meter</option>
            </select>
            {validationErrors.type && (
              <p className="text-red-500 text-sm mt-1">
                {validationErrors.type}
              </p>
            )}
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Device'}
          </Button>
        </form>
      </div>
    </SidebarLayout>
  );
}
