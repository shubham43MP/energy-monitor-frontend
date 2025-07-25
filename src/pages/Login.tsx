import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/authService';
import { AxiosError } from 'axios';
import { loginSchema } from '../schemas/validation/loginSchema';
import { InputField } from '../components/InputField/InputField';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import mainImage from './../assets/mainImage.png';
import Iphone from '../components/icons/Iphone';
import Google from '../components/icons/Google';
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
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="hidden md:flex bg-black items-center justify-center">
        <img src={mainImage} alt="Visual" className="w-[80%]" />
      </div>

      <div className="flex flex-col justify-center px-20 md:px-20 lg:px-32 xl:px-60 py-8">
        <h2 className="flex justify-center text-3xl font-bold mb-6">Log in</h2>
        {error && (
          <div className="text-red-600 text-sm mb-4 text-center">{error}</div>
        )}
        <form onSubmit={handleSubmit}>
          <InputField
            label="Email Address"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={fieldErrors.email}
            icon={<FaEnvelope />}
          />
          <InputField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            error={fieldErrors.password}
            icon={<FaLock />}
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 cursor-pointer"
          >
            Login
          </button>

          <div className="flex items-center my-6">
            <hr className="flex-grow border-t" />
            <span className="mx-4 text-gray-400">Or</span>
            <hr className="flex-grow border-t" />
          </div>

          <div className="flex gap-4 text-sm justify-between">
            <button className="flex-1 border rounded py-1 flex items-center justify-center gap-2">
              <Iphone className="w-10" />
              Login with Apple
            </button>
            <button className="flex-1 border rounded py-1 flex items-center justify-center gap-2">
              <Google className="w-8 h-5" />
              Login with Google
            </button>
          </div>
        </form>

        <p className="text-sm text-center mt-6 text-gray-400">
          Don’t have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
