import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/authService';
import { AxiosError } from 'axios';
import { registerSchema } from '../schemas/validation/registerSchema';
import { InputField } from '../components/InputField/InputField';
import { FaEnvelope, FaLock, FaUser } from 'react-icons/fa';
import mainImage from './../assets/mainImage.png';
import Iphone from '../components/icons/Iphone';
import Google from '../components/icons/Google';
import Button from '../components/Button/Button';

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
    setGeneralError('');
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
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="hidden md:flex bg-black items-center justify-center">
        <img src={mainImage} alt="Visual" className="w-[80%]" />
      </div>

      <div className="flex flex-col justify-center px-20 md:px-20 lg:px-32 xl:px-60 py-8">
        <h2 className="text-3xl font-bold mb-6 text-center">Sign up</h2>
        {generalError && (
          <div className="text-red-600 text-sm mb-4 text-center">
            {generalError}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <InputField
            label="Full Name"
            name="username"
            value={formData.username}
            onChange={handleChange}
            icon={<FaUser />}
            error={fieldErrors.username}
          />
          <InputField
            label="Email Address"
            name="email"
            value={formData.email}
            onChange={handleChange}
            icon={<FaEnvelope />}
            error={fieldErrors.email}
          />
          <InputField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            icon={<FaLock />}
            error={fieldErrors.password}
          />

          <Button type="submit" variant="primary">
            Sign up
          </Button>
          <div className="flex items-center my-6">
            <hr className="flex-grow border-t" />
            <span className="mx-4 text-gray-400">Or</span>
            <hr className="flex-grow border-t" />
          </div>

          <div className="flex gap-4 text-sm justify-between">
            <Button
              variant="outline"
              className="flex justify-center items-center"
            >
              <Iphone className="w-10" />
              Sign up with Apple
            </Button>
            <Button
              variant="outline"
              className="flex justify-center items-center"
            >
              <Google className="w-8 h-5" />
              Sign up with Google
            </Button>
          </div>
        </form>

        <p className="text-sm text-center mt-6 text-gray-400">
          Already have an account?{' '}
          <Link to="/" className="text-blue-600 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
