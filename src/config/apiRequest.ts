import apiErrorHandler from './apiErrorHandler';

const apiRequest = async (requestPromise: Promise<any>) => {
  try {
    const response = await requestPromise;

    if (response.status >= 200 && response.status < 300) {
      return {
        data: response?.data || [],
        statusCode: response?.status,
        status: true,
        message: response?.data?.message || 'API request successful',
      };
    } else {
      return await apiErrorHandler({ response });
    }
  } catch (error) {
    return await apiErrorHandler(error);
  }
};

export default apiRequest;
