const handleLogout = () => {
  if (typeof window !== 'undefined') localStorage.removeItem('token');
};

export default handleLogout;
