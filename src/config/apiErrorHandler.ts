import { handleLogout } from '@/app/actions';

const apiErrorHandler = async (error: any) => {
  const { response } = error;

  if (!response) {
    return { data: null, statusCode: 0, status: false, message: error?.message || 'Network error' };
  }

  if (response.status === 401) {
    if (typeof window !== 'undefined') localStorage.removeItem('token');
    handleLogout();
    return {
      data: null,
      statusCode: 401,
      status: false,
      message: 'Unauthorized: please login again',
    };
  }

  return {
    data: null,
    statusCode: response.status || 500,
    status: false,
    message: response?.data?.message || 'Something went wrong',
  };
};

export default apiErrorHandler;
