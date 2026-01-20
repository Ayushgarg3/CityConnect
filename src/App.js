import React, { useState } from 'react';
import { Search, MapPin, Phone, Mail, Star, Filter, Home, User, LogOut, LogIn } from 'lucide-react';

const LocalServicesFinder = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArea, setSelectedArea] = useState('all');
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'login', 'register'
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Login/Register form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');

  const serviceCategories = [
    { id: 'barber', name: 'Barber', icon: '✂️' },
    { id: 'plumber', name: 'Plumber', icon: '🔧' },
    { id: 'electrician', name: 'Electrician', icon: '⚡' },
    { id: 'gas', name: 'Gas Repair', icon: '🔥' },
    { id: 'wifi', name: 'WiFi/Internet', icon: '📡' }
  ];

  const services = [
    {
      id: 1,
      name: "Mike's Barbershop",
      category: 'barber',
      area: 'Downtown',
      rating: 4.8,
      reviews: 127,
      phone: '+1 (555) 123-4567',
      email: 'mike@barbershop.com',
      address: '123 Main St, Downtown',
      description: 'Professional haircuts and grooming services',
      available: 'Mon-Sat, 9AM-7PM'
    },
    {
      id: 2,
      name: 'Quick Fix Plumbing',
      category: 'plumber',
      area: 'Westside',
      rating: 4.9,
      reviews: 203,
      phone: '+1 (555) 234-5678',
      email: 'contact@quickfixplumbing.com',
      address: '456 Oak Ave, Westside',
      description: '24/7 emergency plumbing services',
      available: '24/7 Emergency Service'
    },
    {
      id: 3,
      name: 'Bright Spark Electrical',
      category: 'electrician',
      area: 'Downtown',
      rating: 4.7,
      reviews: 156,
      phone: '+1 (555) 345-6789',
      email: 'info@brightspark.com',
      address: '789 Electric Blvd, Downtown',
      description: 'Licensed electricians for all your needs',
      available: 'Mon-Fri, 8AM-6PM'
    },
    {
      id: 4,
      name: 'Style Studio',
      category: 'barber',
      area: 'Eastside',
      rating: 4.6,
      reviews: 89,
      phone: '+1 (555) 456-7890',
      email: 'hello@stylestudio.com',
      address: '321 Fashion St, Eastside',
      description: 'Modern cuts and classic styles',
      available: 'Tue-Sun, 10AM-8PM'
    },
    {
      id: 5,
      name: 'SafeGas Solutions',
      category: 'gas',
      area: 'Northside',
      rating: 4.9,
      reviews: 178,
      phone: '+1 (555) 567-8901',
      email: 'service@safegas.com',
      address: '654 Safety Rd, Northside',
      description: 'Gas line installation and repair experts',
      available: '24/7 Emergency Service'
    },
    {
      id: 6,
      name: 'FastConnect WiFi',
      category: 'wifi',
      area: 'Downtown',
      rating: 4.5,
      reviews: 234,
      phone: '+1 (555) 678-9012',
      email: 'support@fastconnect.com',
      address: '987 Tech Plaza, Downtown',
      description: 'High-speed internet installation',
      available: 'Mon-Sat, 9AM-6PM'
    },
    {
      id: 7,
      name: 'Pro Plumbing Services',
      category: 'plumber',
      area: 'Eastside',
      rating: 4.8,
      reviews: 145,
      phone: '+1 (555) 789-0123',
      email: 'info@proplumbing.com',
      address: '147 Water St, Eastside',
      description: 'Reliable plumbing solutions',
      available: 'Mon-Fri, 7AM-7PM'
    },
    {
      id: 8,
      name: 'PowerTech Electrical',
      category: 'electrician',
      area: 'Westside',
      rating: 4.7,
      reviews: 112,
      phone: '+1 (555) 890-1234',
      email: 'contact@powertech.com',
      address: '258 Volt Ave, Westside',
      description: 'Commercial and residential electrical work',
      available: 'Mon-Sat, 8AM-5PM'
    },
    {
      id: 9,
      name: 'NetSpeed Pro',
      category: 'wifi',
      area: 'Northside',
      rating: 4.6,
      reviews: 167,
      phone: '+1 (555) 901-2345',
      email: 'hello@netspeed.com',
      address: '369 Broadband Ln, Northside',
      description: 'Fiber optic and WiFi specialists',
      available: 'Mon-Sun, 8AM-8PM'
    },
    {
      id: 10,
      name: 'City Gas Repair',
      category: 'gas',
      area: 'Downtown',
      rating: 4.8,
      reviews: 198,
      phone: '+1 (555) 012-3456',
      email: 'service@citygas.com',
      address: '741 Pipeline St, Downtown',
      description: 'Certified gas technicians',
      available: '24/7 Emergency Service'
    }
  ];

  const areas = ['all', 'Downtown', 'Westside', 'Eastside', 'Northside'];

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesArea = selectedArea === 'all' || service.area === selectedArea;
    return matchesCategory && matchesSearch && matchesArea;
  });

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginEmail && loginPassword) {
      // Simulate login (in real app, you'd validate against a database)
      setCurrentUser({ name: loginEmail.split('@')[0], email: loginEmail });
      setIsLoggedIn(true);
      setCurrentPage('home');
      setLoginEmail('');
      setLoginPassword('');
      alert('Login successful!');
    } else {
      alert('Please fill in all fields');
    }
  };

  // Handle Registration
  const handleRegister = (e) => {
    e.preventDefault();
    if (!registerName || !registerEmail || !registerPassword || !registerConfirmPassword) {
      alert('Please fill in all fields');
      return;
    }
    if (registerPassword !== registerConfirmPassword) {
      alert('Passwords do not match');
      return;
    }
    if (registerPassword.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }
    
    // Simulate registration (in real app, you'd save to database)
    setCurrentUser({ name: registerName, email: registerEmail });
    setIsLoggedIn(true);
    setCurrentPage('home');
    setRegisterName('');
    setRegisterEmail('');
    setRegisterPassword('');
    setRegisterConfirmPassword('');
    alert('Registration successful!');
  };

  // Handle Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    alert('Logged out successfully');
  };

  // Login Page
  const LoginPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-4">
              <LogIn className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-gray-600 mt-2">Login to access local services</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 text-indigo-600 border-gray-300 rounded" />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-sm text-indigo-600 hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <button
                onClick={() => setCurrentPage('register')}
                className="text-indigo-600 font-medium hover:underline"
              >
                Sign up
              </button>
            </p>
          </div>

          <div className="mt-6">
            <button
              onClick={() => setCurrentPage('home')}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition"
            >
              Continue as Guest
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Register Page
  const RegisterPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-4">
              <User className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
            <p className="text-gray-600 mt-2">Join LocalConnect today</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="John Doe"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={registerEmail}
                onChange={(e) => setRegisterEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={registerPassword}
                onChange={(e) => setRegisterPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                value={registerConfirmPassword}
                onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex items-start">
              <input type="checkbox" className="w-4 h-4 mt-1 text-indigo-600 border-gray-300 rounded" required />
              <label className="ml-2 text-sm text-gray-600">
                I agree to the{' '}
                <a href="#" className="text-indigo-600 hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
            >
              Create Account
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <button
                onClick={() => setCurrentPage('login')}
                className="text-indigo-600 font-medium hover:underline"
              >
                Sign in
              </button>
            </p>
          </div>

          <div className="mt-6">
            <button
              onClick={() => setCurrentPage('home')}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition"
            >
              Continue as Guest
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Render appropriate page
  if (currentPage === 'login') {
    return <LoginPage />;
  }

  if (currentPage === 'register') {
    return <RegisterPage />;
  }

  // Main Home Page
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Home className="w-8 h-8 text-indigo-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">LocalConnect</h1>
                <p className="text-sm text-gray-600">Your guide to local services</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {isLoggedIn ? (
                <>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">Welcome, {currentUser.name}!</p>
                    <p className="text-xs text-gray-600">{currentUser.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setCurrentPage('login')}
                    className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Login</span>
                  </button>
                  <button
                    onClick={() => setCurrentPage('register')}
                    className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                  >
                    <User className="w-4 h-4" />
                    <span>Sign Up</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-3">Welcome to Your New Neighborhood!</h2>
          <p className="text-xl text-indigo-100">Find reliable local services in minutes</p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="max-w-7xl mx-auto px-4 -mt-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Area Filter */}
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none"
              >
                <option value="all">All Areas</option>
                {areas.filter(a => a !== 'all').map(area => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-center bg-indigo-50 rounded-lg px-4 py-2">
              <Filter className="w-5 h-5 text-indigo-600 mr-2" />
              <span className="font-semibold text-indigo-900">
                {filteredServices.length} Services Found
              </span>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Services
            </button>
            {serviceCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  selectedCategory === cat.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => (
            <div key={service.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 to-blue-500 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white">{service.name}</h3>
                    <p className="text-indigo-100 text-sm mt-1">{service.category.charAt(0).toUpperCase() + service.category.slice(1)}</p>
                  </div>
                  <div className="bg-white rounded-full px-3 py-1 flex items-center">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="ml-1 font-bold text-gray-900">{service.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-start text-sm">
                    <MapPin className="w-4 h-4 text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{service.address}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Phone className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                    <a href={`tel:${service.phone}`} className="text-indigo-600 hover:underline">
                      {service.phone}
                    </a>
                  </div>
                  <div className="flex items-center text-sm">
                    <Mail className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                    <a href={`mailto:${service.email}`} className="text-indigo-600 hover:underline">
                      {service.email}
                    </a>
                  </div>
                </div>

                <div className="border-t pt-3">
                  <p className="text-xs text-gray-500 mb-3">
                    <span className="font-semibold">Available:</span> {service.available}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{service.reviews} reviews</span>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                      Contact Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No services found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">© 2026 LocalConnect - Helping newcomers find trusted local services</p>
          <p className="text-gray-500 text-sm mt-2">Making your move easier, one service at a time</p>
        </div>
      </footer>
    </div>
  );
};

export default LocalServicesFinder;