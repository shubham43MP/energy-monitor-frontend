import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../services/authService';
import { AxiosError } from 'axios';
import { registerSchema } from '../schemas/validation/registerSchema';
import InputField from '../components/InputField/InputField';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError('');
    setFieldErrors({});

    const { error: validationError } = registerSchema.validate(formData, {
      abortEarly: false,
    });

    if (validationError) {
      const errors: Record<string, string> = {};
      validationError.details.forEach((d) => {
        if (d.path[0]) errors[d.path[0] as string] = d.message;
      });
      setFieldErrors(errors);
      return;
    }

    try {
      await registerUser(formData);
      navigate('/');
    } catch (err) {
      if (err instanceof AxiosError && err.response?.data?.error) {
        setGeneralError(err.response.data.error);
      } else {
        setGeneralError('Something went wrong. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

        {generalError && (
          <div className="text-red-600 text-sm mb-4 text-center">
            {generalError}
          </div>
        )}

        <InputField
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          error={fieldErrors.username}
        />

        <InputField
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          error={fieldErrors.email}
        />

        <InputField
          name="password"
          placeholder="Password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          error={fieldErrors.password}
        />

        <button
          className="bg-green-600 text-white px-4 py-2 rounded w-full"
          type="submit"
        >
          Register
        </button>
      </form>
    </div>
  );
}
