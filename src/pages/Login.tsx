import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/authService';
import { AxiosError } from 'axios';
import { loginSchema } from '../schemas/validation/loginSchema';
import InputField from '../components/InputField/InputField';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
  const [error, setError] = useState('');
  const { setToken } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error: validationError } = loginSchema.validate(formData, {
      abortEarly: false,
    });

    if (validationError) {
      const fieldErrorMap: { [key: string]: string } = {};
      validationError.details.forEach((detail) => {
        const field = detail.path[0] as string;
        fieldErrorMap[field] = detail.message;
      });

      setFieldErrors(fieldErrorMap);
      setError('');
      return;
    }

    setFieldErrors({});

    try {
      const token = await loginUser(formData);
      setToken(token);
      navigate('/devices');
    } catch (err) {
      if (err instanceof AxiosError && err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Login failed. Please check your credentials.');
      }
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        {error && (
          <div className="text-red-600 text-sm mb-3 text-center">{error}</div>
        )}

        <InputField
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          error={fieldErrors.email}
        />

        <InputField
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          error={fieldErrors.password}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
}
