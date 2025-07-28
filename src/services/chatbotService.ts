import { chatbotApi } from '.';

export const chatbotServiceApi = async ({ obj }: { obj: unknown }) => {
  return await chatbotApi.post('/chat', obj);
};
