import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Dog, Cat, Users, Briefcase, TrendingUp, Copy, Check, CreditCard, Building2, ArrowRight, Gift, HandHeart, Home, BookOpen, Shield, ChevronRight } from 'lucide-react';

const Donations = () => {
  const [copied, setCopied] = useState('');
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState('');
  const [activeTab, setActiveTab] = useState('bank');
  const [showQRModal, setShowQRModal] = useState(false);
  const [animatedCount, setAnimatedCount] = useState({ animals: 0, women: 0, families: 0 });

  const donationAmounts = [500, 1000, 2500, 5000, 10000];

  const impactData = [
    { icon: Dog, label: 'Animals Rescued', value: 1250, color: 'from-blue-500 to-cyan-500', suffix: '+' },
    { icon: Users, label: 'Women Empowered', value: 850, color: 'from-pink-500 to-rose-500', suffix: '+' },
    { icon: Home, label: 'Families Supported', value: 500, color: 'from-purple-500 to-indigo-500', suffix: '+' }
  ];

  const causes = [
    {
      icon: Heart,
      title: 'Rescue & Medical Care',
      description: 'Emergency treatment and rehabilitation for injured animals',
      color: 'from-red-500 to-pink-500',
      image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop'
    },
    {
      icon: Home,
      title: 'Shelter & Food',
      description: 'Safe homes, nutritious meals, and sterilization programs',
      color: 'from-orange-500 to-amber-500',
      image: 'https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=400&h=300&fit=crop'
    },
    {
      icon: Briefcase,
      title: 'Women Empowerment',
      description: 'Skill development and livelihood support programs',
      color: 'from-purple-500 to-pink-500',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop'
    },
    {
      icon: TrendingUp,
      title: 'Community Welfare',
      description: 'Awareness programs and community development initiatives',
      color: 'from-green-500 to-emerald-500',
      image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=400&h=300&fit=crop'
    }
  ];

  const bankDetails = [
    { label: 'Beneficiary Name', value: 'Utkarsh Global Foundation', icon: Building2 },
    { label: 'Bank Name', value: 'Bank of Maharashtra', icon: Building2 },
    { label: 'Branch', value: 'Mulund Colony, Mulund West, Mumbai – 400 082', icon: Building2 },
    { label: 'Account Number', value: '60220550003', icon: CreditCard },
    { label: 'IFSC Code', value: 'MAHB0000789', icon: Shield },
    { label: 'MICR Code', value: '400014061', icon: Shield }
  ];

  useEffect(() => {
    const animateValue = (key, end) => {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setAnimatedCount(prev => ({ ...prev, [key]: end }));
          clearInterval(timer);
        } else {
          setAnimatedCount(prev => ({ ...prev, [key]: Math.floor(start) }));
        }
      }, 16);
    };

    animateValue('animals', 1250);
    animateValue('women', 850);
    animateValue('families', 500);
  }, []);

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleDonate = () => {
    const amount = selectedAmount || customAmount;
    if (amount) {
      alert(`Thank you for your donation of ₹${amount}! Redirecting to payment...`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/90 to-pink-600/90"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/2 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center animate-fadeInUp">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-md rounded-full mb-6 animate-pulse">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span className="text-white font-semibold">Make a Difference Today</span>
              <Sparkles className="w-5 h-5 text-yellow-300" />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              <Heart className="inline-block w-12 h-12 md:w-16 md:h-16 text-red-300 animate-pulse mb-2" />
              <br />
              Donate & Create Hope
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              Your support helps us rescue animals, empower women, and uplift communities. Every contribution creates hope, dignity, and a better future.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={() => document.getElementById('donation-form').scrollIntoView({ behavior: 'smooth' })}
                className="group px-8 py-4 bg-white text-orange-600 rounded-full font-bold text-lg shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105 transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  Donate Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
              
              <button 
                onClick={() => document.getElementById('our-impact').scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border-2 border-white rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300"
              >
                See Our Impact
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {impactData.map((item, index) => {
              const Icon = item.icon;
              const counts = { animals: animatedCount.animals, women: animatedCount.women, families: animatedCount.families };
              const key = item.label.toLowerCase().includes('animal') ? 'animals' : item.label.toLowerCase().includes('women') ? 'women' : 'families';
              
              return (
                <div
                  key={index}
                  className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  
                  <div className="relative z-10">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-5xl font-bold text-gray-900 mb-2">
                      {counts[key]}{item.suffix}
                    </h3>
                    <p className="text-gray-600 font-medium">{item.label}</p>
                  </div>

                  <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${item.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section id="our-impact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full text-sm font-semibold mb-4">
              Our Mission
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              🐾 Your Donation <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">Helps</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {causes.map((cause, index) => {
              const Icon = cause.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={cause.image} 
                      alt={cause.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${cause.color} opacity-60`}></div>
                    <div className="absolute top-4 left-4">
                      <div className={`w-14 h-14 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                      {cause.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {cause.description}
                    </p>
                    <button className="flex items-center gap-2 text-orange-600 font-semibold group-hover:gap-4 transition-all">
                      Learn More 
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Donation Form Section */}
      <section id="donation-form" className="py-20 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fadeInUp">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full text-sm font-semibold mb-4">
              Support Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Choose Your <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">Contribution</span>
            </h2>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            {/* Donation Amount Selection */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Select Amount</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                {donationAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                    }}
                    className={`relative group p-6 rounded-2xl border-2 font-bold text-xl transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'border-orange-500 bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/50'
                        : 'border-gray-200 hover:border-orange-300 text-gray-700'
                    }`}
                  >
                    <Gift className={`w-6 h-6 mx-auto mb-2 ${selectedAmount === amount ? 'text-white' : 'text-orange-500'}`} />
                    ₹{amount.toLocaleString()}
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Or Enter Custom Amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-400">₹</span>
                  <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(null);
                    }}
                    placeholder="Enter amount"
                    className="w-full pl-12 pr-4 py-4 text-xl border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Tabs */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={() => setActiveTab('bank')}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === 'bank'
                      ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Building2 className="w-5 h-5" />
                  Bank Transfer
                </button>
                <button
                  onClick={() => setActiveTab('upi')}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === 'upi'
                      ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  UPI / QR Code
                </button>
              </div>

              {/* Bank Transfer Details */}
              {activeTab === 'bank' && (
                <div className="animate-fadeIn">
                  <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-6">
                    <Building2 className="w-6 h-6 text-orange-500" />
                    Bank Transfer Details
                  </h3>

              <div className="space-y-4">
                {bankDetails.map((detail, index) => {
                  const Icon = detail.icon;
                  return (
                    <div
                      key={index}
                      className="group relative bg-gradient-to-r from-gray-50 to-orange-50 rounded-xl p-4 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                            <Icon className="w-5 h-5 text-orange-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-600 font-medium">{detail.label}</p>
                            <p className="text-lg font-bold text-gray-900">{detail.value}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => copyToClipboard(detail.value, detail.label)}
                          className="ml-4 p-2 rounded-lg bg-white hover:bg-orange-100 transition-all duration-300 transform hover:scale-110"
                        >
                          {copied === detail.label ? (
                            <Check className="w-5 h-5 text-green-600" />
                          ) : (
                            <Copy className="w-5 h-5 text-gray-600" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

                  <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
                    <p className="text-sm text-blue-900">
                      <strong>💡 Transfer Methods:</strong> You can donate via NEFT, IMPS, RTGS, or UPI. Please share the transaction details with us for confirmation.
                    </p>
                  </div>
                </div>
              )}

              {/* UPI / QR Code Section */}
              {activeTab === 'upi' && (
                <div className="animate-fadeIn">
                  <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-6">
                    <CreditCard className="w-6 h-6 text-orange-500" />
                    Scan & Pay via UPI
                  </h3>

                  <div className="grid md:grid-cols-2 gap-8">
                    {/* QR Code Card */}
                    <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl p-6 md:p-8 text-center">
                      <div className="bg-white rounded-2xl p-4 md:p-8 shadow-2xl mx-auto max-w-lg">
                        <div className="mb-6">
                          <img 
                            src="https://pvccardprinting.in/wp-content/uploads/2024/07/phone-pe-qr-code-print.webp" 
                            alt="Google Pay" 
                            className="h-10 md:h-14 mx-auto"
                          />
                        </div>
                        
                        {/* Large QR Code */}
                        <div className="w-full max-w-sm mx-auto bg-white border-4 border-gray-200 rounded-2xl p-4 md:p-6 mb-6 hover:border-orange-300 transition-all cursor-pointer group" onClick={() => setShowQRModal(true)}>
                          <div className="aspect-square bg-white rounded-xl flex items-center justify-center relative overflow-hidden">
                            {/* Replace this URL with your actual QR code image */}
                            <img 
                              src="https://pvccardprinting.in/wp-content/uploads/2024/07/phone-pe-qr-code-print.webp" 
                              alt="UPI QR Code" 
                              className="w-full h-full object-contain p-2"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all rounded-xl flex items-center justify-center">
                              <span className="text-gray-900 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 px-4 py-2 rounded-lg">
                                Click to Enlarge
                              </span>
                            </div>
                          </div>
                          <p className="text-sm text-gray-500 mt-3 font-medium">Scan with any UPI app</p>
                        </div>

                        {/* Payment App Icons */}
                        <div className="flex justify-center gap-3 md:gap-4 flex-wrap mb-6">
                          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-blue-500 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                            <span className="text-white text-xs md:text-sm font-bold">Paytm</span>
                          </div>
                          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-green-500 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                            <span className="text-white text-xs md:text-sm font-bold">GPay</span>
                          </div>
                          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-purple-500 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                            <span className="text-white text-xs md:text-sm font-bold">PhonePe</span>
                          </div>
                          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-blue-600 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                            <span className="text-white text-xs md:text-sm font-bold">BHIM</span>
                          </div>
                        </div>

                        <div className="border-t-2 border-gray-200 pt-4 md:pt-6">
                          <p className="text-xs md:text-sm font-semibold text-gray-700 mb-2">UPI ID</p>
                          <div className="flex items-center justify-center gap-2 bg-gray-50 rounded-xl p-3 md:p-4">
                            <p className="text-lg md:text-xl font-bold text-gray-900">utkarsh@paytm</p>
                            <button
                              onClick={() => copyToClipboard('utkarsh@paytm', 'UPI ID')}
                              className="p-2 md:p-3 rounded-lg bg-orange-100 hover:bg-orange-200 transition-all hover:scale-110"
                            >
                              {copied === 'UPI ID' ? (
                                <Check className="w-5 h-5 text-green-600" />
                              ) : (
                                <Copy className="w-5 h-5 text-orange-600" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => setShowQRModal(true)}
                        className="mt-6 px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2 mx-auto"
                      >
                        <CreditCard className="w-5 h-5" />
                        View Full Screen QR
                      </button>
                    </div>

                    {/* Instructions Card */}
                    <div className="space-y-6">
                      <div className="bg-white rounded-2xl p-6 shadow-lg">
                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <span className="w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm">1</span>
                          Scan QR Code
                        </h4>
                        <p className="text-gray-600">
                          Open any UPI app (Paytm, Google Pay, PhonePe, BHIM) and scan the QR code above.
                        </p>
                      </div>

                      <div className="bg-white rounded-2xl p-6 shadow-lg">
                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <span className="w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm">2</span>
                          Enter Amount
                        </h4>
                        <p className="text-gray-600">
                          Enter your desired donation amount or use the UPI ID: <strong>utkarsh@paytm</strong>
                        </p>
                      </div>

                      <div className="bg-white rounded-2xl p-6 shadow-lg">
                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <span className="w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm">3</span>
                          Complete Payment
                        </h4>
                        <p className="text-gray-600">
                          Confirm the payment and share the transaction ID with us for acknowledgment.
                        </p>
                      </div>

                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
                        <p className="text-sm text-green-900">
                          <strong>✅ Safe & Secure:</strong> All UPI transactions are encrypted and secure. You'll receive an instant confirmation.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Action Button */}
            <button
              onClick={handleDonate}
              className="group relative w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold py-5 px-8 rounded-xl overflow-hidden transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-orange-500/50"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 text-xl">
                <HandHeart className="w-6 h-6 group-hover:scale-110 transition-transform" />
                Proceed to Donate
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </button>
          </div>
        </div>
      </section>

      {/* QR Code Modal - Full Screen */}
      {showQRModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setShowQRModal(false)}>
          <div className="bg-white rounded-3xl p-6 md:p-10 max-w-2xl w-full shadow-2xl animate-scaleIn relative" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowQRModal(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-all hover:scale-110"
            >
              <span className="text-gray-600 text-2xl">×</span>
            </button>

            <div className="text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Scan to Donate</h3>
              <p className="text-gray-600 mb-8">Use any UPI app to complete your donation</p>
              
              <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-3xl p-6 md:p-10 mb-8">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Google_Pay_Logo_%282020%29.svg/512px-Google_Pay_Logo_%282020%29.svg.png" 
                  alt="Google Pay" 
                  className="h-12 md:h-16 mx-auto mb-6"
                />
                
                {/* Extra Large QR Code */}
                <div className="w-full max-w-md mx-auto bg-white border-4 border-gray-300 rounded-3xl p-6 md:p-8 shadow-2xl">
                  <div className="aspect-square bg-white rounded-2xl flex items-center justify-center overflow-hidden">
                    {/* Replace this URL with your actual QR code image */}
                    <img 
                      src="https://via.placeholder.com/600x600/1a1a1a/ffffff?text=YOUR+QR+CODE+HERE" 
                      alt="UPI QR Code Full Size" 
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                  <p className="text-sm md:text-base text-gray-600 mt-4 font-semibold">Point your camera here</p>
                </div>

                <div className="mt-8 space-y-4">
                  {/* UPI ID Section */}
                  <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg">
                    <p className="text-sm md:text-base text-gray-600 mb-2 font-semibold">UPI ID</p>
                    <div className="flex items-center justify-center gap-3 bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl p-4">
                      <p className="text-xl md:text-2xl font-bold text-gray-900">utkarsh@paytm</p>
                      <button
                        onClick={() => copyToClipboard('utkarsh@paytm', 'UPI ID Modal')}
                        className="p-3 rounded-lg bg-white hover:bg-orange-100 transition-all hover:scale-110 shadow-md"
                      >
                        {copied === 'UPI ID Modal' ? (
                          <Check className="w-6 h-6 text-green-600" />
                        ) : (
                          <Copy className="w-6 h-6 text-orange-600" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Payment Apps */}
                  <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg">
                    <p className="text-sm md:text-base text-gray-600 mb-4 font-semibold">Supported Payment Apps</p>
                    <div className="flex justify-center gap-4 md:gap-6">
                      <div className="text-center">
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-blue-500 flex items-center justify-center shadow-lg hover:scale-110 transition-transform mx-auto mb-2">
                          <span className="text-white text-xs md:text-sm font-bold">Paytm</span>
                        </div>
                        <p className="text-xs text-gray-600">Paytm</p>
                      </div>
                      <div className="text-center">
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg hover:scale-110 transition-transform mx-auto mb-2">
                          <span className="text-white text-xs md:text-sm font-bold">GPay</span>
                        </div>
                        <p className="text-xs text-gray-600">Google Pay</p>
                      </div>
                      <div className="text-center">
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-purple-500 flex items-center justify-center shadow-lg hover:scale-110 transition-transform mx-auto mb-2">
                          <span className="text-white text-xs md:text-sm font-bold">PhonePe</span>
                        </div>
                        <p className="text-xs text-gray-600">PhonePe</p>
                      </div>
                      <div className="text-center">
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-blue-600 flex items-center justify-center shadow-lg hover:scale-110 transition-transform mx-auto mb-2">
                          <span className="text-white text-xs md:text-sm font-bold">BHIM</span>
                        </div>
                        <p className="text-xs text-gray-600">BHIM UPI</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowQRModal(false)}
                className="w-full py-4 md:py-5 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Thank You Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-300 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Heart className="w-20 h-20 text-white mx-auto mb-6 animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            🤝 Thank You for Your Support
          </h2>
          <p className="text-xl text-white/90 leading-relaxed mb-8">
            Your kindness saves lives and empowers futures. Together, we can build a more compassionate society. 🐶🐱💛
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 text-6xl">
            <span className="animate-bounce">🐕</span>
            <span className="animate-bounce animation-delay-200">🐈</span>
            <span className="animate-bounce animation-delay-400">💝</span>
            <span className="animate-bounce animation-delay-600">🌟</span>
            <span className="animate-bounce animation-delay-800">🙏</span>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .animation-delay-800 {
          animation-delay: 0.8s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Donations;