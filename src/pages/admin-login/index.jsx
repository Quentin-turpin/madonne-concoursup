import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import LoginBenefits from './components/LoginBenefits';
import LoginFooter from './components/LoginFooter';

const AdminLogin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const authData = localStorage.getItem('auth');
    if (authData) {
      const { role } = JSON.parse(authData);
      if (role === 'jury') {
        navigate('/jury-correction-interface');
      } else {
        navigate('/admin-dashboard');
      }
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <LoginHeader />
      
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Login Form Section */}
            <div className="flex justify-center lg:justify-end">
              <LoginForm />
            </div>
            
            {/* Benefits Section */}
            <div className="hidden lg:block">
              <LoginBenefits />
            </div>
          </div>
          
          {/* Mobile Benefits Section */}
          <div className="lg:hidden mt-12">
            <div className="max-w-2xl mx-auto">
              <LoginBenefits />
            </div>
          </div>
        </div>
      </main>
      
      <LoginFooter />
    </div>
  );
};

export default AdminLogin;