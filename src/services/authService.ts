import { authApi } from '.';

export const loginUser = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const res = await authApi.post('/user/login', { email, password });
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
  await authApi.post('/user/create', { username, email, password });
};
