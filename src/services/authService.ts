import { api } from './api';

export const loginUser = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const res = await api.post('/user/login', { email, password });
  return res.data.token;
};

export const registerUser = async ({
  username,
  email,
  password,
}: {
  username: string;
  email: string;
  password: string;
}) => {
  await api.post('/user/create', { username, email, password });
};
