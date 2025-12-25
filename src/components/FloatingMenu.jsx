// components/FloatingMenu.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Home, LogIn, UserPlus, User } from 'lucide-react';

const FloatingMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="absolute bottom-14 right-0 bg-white rounded-lg shadow-xl p-2 min-w-45">
          <Link 
            to="/" 
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-md"
            onClick={() => setIsOpen(false)}
          >
            <Home className="w-5 h-5" />
            <span>Landing Page</span>
          </Link>
          
          <Link 
            to="/login" 
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-md"
            onClick={() => setIsOpen(false)}
          >
            <LogIn className="w-5 h-5" />
            <span>Login</span>
          </Link>
          
          <Link 
            to="/signup" 
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-md"
            onClick={() => setIsOpen(false)}
          >
            <UserPlus className="w-5 h-5" />
            <span>Sign Up</span>
          </Link>
          
          <Link 
            to="/profile" 
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-md"
            onClick={() => setIsOpen(false)}
          >
            <User className="w-5 h-5" />
            <span>Profile</span>
          </Link>
        </div>
      )}
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-purple-600 text-white p-4 rounded-full shadow-lg hover:bg-purple-700 transition"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>
    </div>
  );
};

export default FloatingMenu;