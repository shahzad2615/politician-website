import React, { useState } from 'react';
import { Calendar, MapPin, Users, Heart, Shield, Stethoscope, Megaphone, BookOpen, Award, ChevronRight, Clock, CheckCircle, User, Mail, Phone, MessageSquare, Briefcase, Send, Target, TrendingUp, PawPrint, Sparkles } from 'lucide-react';

const Events = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', profession: '', interest: '', experience: '', message: ''
  });
  const [focusedField, setFocusedField] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const upcomingEvents = [
    {
      id: 1,
      title: "Rabies Mukti Mass Vaccination Drive",
      date: "12 Feb 2026",
      location: "Mulund West, Mumbai",
      description: "Free anti-rabies vaccination for street dogs and cats to prevent the spread of rabies.",
      category: "Rabies Mukti Mission",
      color: "from-blue-500 to-cyan-500",
      icon: Shield,
      time: "9:00 AM - 3:00 PM",
      volunteers: 25,
      animals: 150
    },
    {
      id: 2,
      title: "Community Awareness Program on Rabies Prevention",
      date: "20 Feb 2026",
      location: "Bhandup, Mumbai",
      description: "Public awareness session on rabies prevention, animal bite safety, and first aid.",
      category: "Awareness Program",
      color: "from-purple-500 to-pink-500",
      icon: Megaphone,
      time: "10:00 AM - 1:00 PM",
      volunteers: 15,
      attendees: 200
    },
    {
      id: 3,
      title: "Volunteer Orientation & Training",
      date: "28 Feb 2026",
      location: "Utkarsh Foundation Office, Mumbai",
      description: "Training session for new volunteers on animal handling and rescue protocols.",
      category: "Volunteer Program",
      color: "from-orange-500 to-red-500",
      icon: Users,
      time: "11:00 AM - 2:00 PM",
      volunteers: 30,
      slots: 50
    }
  ];

  const pastEvents = [
    {
      id: 1,
      title: "World Rabies Day Vaccination Drive",
      date: "28 Sep 2025",
      location: "Powai, Mumbai",
      description: "Vaccinated over 300 street dogs as part of World Rabies Day initiative.",
      category: "Rabies Mukti Mission",
      color: "from-green-500 to-emerald-500",
      icon: Shield,
      impact: "300+ dogs vaccinated",
      volunteers: 35
    },
    {
      id: 2,
      title: "Free Sterilization Camp for Street Dogs",
      date: "15 Aug 2025",
      location: "Kanjurmarg, Mumbai",
      description: "Sterilization and post-operative care provided to reduce animal population humanely.",
      category: "Animal Welfare",
      color: "from-indigo-500 to-purple-500",
      icon: Stethoscope,
      impact: "120+ surgeries completed",
      volunteers: 20
    },
    {
      id: 3,
      title: "School Awareness Program on Animal Safety",
      date: "10 Jul 2025",
      location: "Govt. School, Mulund",
      description: "Educated students about safe interaction with animals and compassion.",
      category: "Education & Awareness",
      color: "from-yellow-500 to-orange-500",
      icon: BookOpen,
      impact: "500+ students reached",
      volunteers: 12
    }
  ];

  const volunteerRoles = [
    { icon: Shield, title: 'Vaccination Drives', description: 'Assist in vaccination & sterilization' },
    { icon: Heart, title: 'Animal Rescue', description: 'First response & emergency care' },
    { icon: Megaphone, title: 'Awareness Campaigns', description: 'Community outreach programs' },
    { icon: Calendar, title: 'Event Coordination', description: 'Logistics & planning support' },
    { icon: Users, title: 'Digital Support', description: 'Content & social media management' }
  ];

  const benefits = [
    { icon: Award, text: 'Certified Participation' },
    { icon: Target, text: 'Hands-on Field Experience' },
    { icon: TrendingUp, text: 'Meaningful Social Impact' },
    { icon: Heart, text: 'Voice for the Voiceless' }
  ];

  const missionImpact = [
    { label: 'Animals Vaccinated', value: '800+', icon: Shield },
    { label: 'Communities Covered', value: '15+', icon: MapPin },
    { label: 'Active Volunteers', value: '120+', icon: Users }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    if (!formData.interest) newErrors.interest = 'Please select an interest area';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', phone: '', profession: '', interest: '', experience: '', message: '' });
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-20 right-10 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center animate-fadeInUp">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-md rounded-full mb-6">
              <PawPrint className="w-5 h-5 text-yellow-300" />
              <span className="text-white font-semibold">Creating Rabies-Free Communities</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              🐕 Rabies Mukti <br />
              <span className="text-cyan-300">Mission</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Our focused initiative to create rabies-free communities through prevention, awareness, and compassionate animal care.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Impact Stats */}
      <section className="py-16 relative -mt-10 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {missionImpact.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-2xl transform hover:-translate-y-2 transition-all duration-500"
                >
                  <Icon className="w-12 h-12 text-blue-600 mb-4 mx-auto" />
                  <h3 className="text-4xl font-bold text-gray-900 text-center mb-2">{stat.value}</h3>
                  <p className="text-gray-600 text-center font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission Objectives */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              🎯 Mission <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Objectives</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Mass Vaccination', desc: 'Anti-rabies vaccination of street animals' },
              { icon: Stethoscope, title: 'Sterilization', desc: 'Control animal population humanely' },
              { icon: Megaphone, title: 'Awareness', desc: 'Rabies prevention & bite management' },
              { icon: Users, title: 'Collaboration', desc: 'Work with authorities & volunteers' }
            ].map((obj, index) => {
              const Icon = obj.icon;
              return (
                <div key={index} className="group bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{obj.title}</h3>
                  <p className="text-gray-600">{obj.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              📅 Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Events</span>
            </h2>

            {/* Tab Selector */}
            <div className="inline-flex bg-white rounded-full p-2 shadow-lg">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === 'upcoming'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Upcoming Events
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === 'past'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Past Events
              </button>
            </div>
          </div>

          {/* Upcoming Events Grid */}
          {activeTab === 'upcoming' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fadeIn">
              {upcomingEvents.map((event, index) => {
                const Icon = event.icon;
                return (
                  <div
                    key={event.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={`h-2 bg-gradient-to-r ${event.color}`}></div>
                    
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${event.color} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full">
                          {event.category}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {event.title}
                      </h3>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm font-medium">{event.date}</span>
                          <Clock className="w-4 h-4 ml-2" />
                          <span className="text-sm">{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{event.location}</span>
                        </div>
                      </div>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {event.description}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1 text-blue-600">
                            <Users className="w-4 h-4" />
                            {event.volunteers} volunteers
                          </span>
                        </div>
                        <button className="flex items-center gap-1 text-blue-600 font-semibold hover:gap-2 transition-all">
                          Register
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Past Events Grid */}
          {activeTab === 'past' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fadeIn">
              {pastEvents.map((event, index) => {
                const Icon = event.icon;
                return (
                  <div
                    key={event.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={`h-2 bg-gradient-to-r ${event.color}`}></div>
                    
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${event.color} flex items-center justify-center`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="px-3 py-1 bg-green-100 text-green-600 text-xs font-semibold rounded-full flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Completed
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {event.title}
                      </h3>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm font-medium">{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{event.location}</span>
                        </div>
                      </div>

                      <p className="text-gray-600 text-sm mb-4">
                        {event.description}
                      </p>

                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3">
                        <p className="text-sm font-semibold text-green-700 flex items-center gap-2">
                          <Sparkles className="w-4 h-4" />
                          {event.impact}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">{event.volunteers} volunteers participated</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Volunteer Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              🙋 Become a <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Volunteer</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join us in creating a safer, kinder society for animals and people.
            </p>
          </div>

          {/* Volunteer Roles */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
            {volunteerRoles.map((role, index) => {
              const Icon = role.icon;
              return (
                <div key={index} className="group text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{role.title}</h3>
                  <p className="text-sm text-gray-600">{role.description}</p>
                </div>
              );
            })}
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
                  <Icon className="w-6 h-6 text-blue-600" />
                  <span className="font-semibold text-gray-900">{benefit.text}</span>
                </div>
              );
            })}
          </div>

          {/* Volunteer Form */}
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-2xl">
            {isSubmitted && (
              <div className="absolute inset-0 bg-white rounded-3xl flex items-center justify-center z-50 animate-scaleIn">
                <div className="text-center">
                  <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4 animate-bounce" />
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">Thank You! 🎉</h3>
                  <p className="text-gray-600">We'll contact you soon with more details.</p>
                </div>
              </div>
            )}

            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Volunteer Registration</h3>
              <p className="text-gray-600">Fill out the form below to join our mission</p>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                  <div className="relative">
                    <User className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${focusedField === 'name' ? 'text-blue-600' : 'text-gray-400'}`} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField('')}
                      className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                        errors.name ? 'border-red-500' : focusedField === 'name' ? 'border-blue-500 shadow-lg shadow-blue-500/20' : 'border-gray-200'
                      }`}
                      placeholder="Your name"
                    />
                  </div>
                  {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                  <div className="relative">
                    <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${focusedField === 'email' ? 'text-blue-600' : 'text-gray-400'}`} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField('')}
                      className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                        errors.email ? 'border-red-500' : focusedField === 'email' ? 'border-blue-500 shadow-lg shadow-blue-500/20' : 'border-gray-200'
                      }`}
                      placeholder="your@email.com"
                    />
                  </div>
                  {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                  <div className="relative">
                    <Phone className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${focusedField === 'phone' ? 'text-blue-600' : 'text-gray-400'}`} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField('')}
                      className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                        errors.phone ? 'border-red-500' : focusedField === 'phone' ? 'border-blue-500 shadow-lg shadow-blue-500/20' : 'border-gray-200'
                      }`}
                      placeholder="+91 9876543210"
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Profession</label>
                  <div className="relative">
                    <Briefcase className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${focusedField === 'profession' ? 'text-blue-600' : 'text-gray-400'}`} />
                    <input
                      type="text"
                      name="profession"
                      value={formData.profession}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('profession')}
                      onBlur={() => setFocusedField('')}
                      className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                        focusedField === 'profession' ? 'border-blue-500 shadow-lg shadow-blue-500/20' : 'border-gray-200'
                      }`}
                      placeholder="Student / Professional"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Interest Area *</label>
                <select
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                    errors.interest ? 'border-red-500' : 'border-gray-200 focus:border-blue-500'
                  }`}
                >
                  <option value="">Select an area</option>
                  <option value="vaccination">Vaccination Drives</option>
                  <option value="rescue">Animal Rescue</option>
                  <option value="awareness">Awareness Campaigns</option>
                  <option value="events">Event Coordination</option>
                  <option value="digital">Digital Support</option>
                </select>
                {errors.interest && <p className="mt-1 text-sm text-red-500">{errors.interest}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Previous Experience (Optional)</label>
                <textarea
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all resize-none"
                  placeholder="Tell us about any relevant experience..."
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-6 w-5 h-5 text-gray-400" />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all resize-none"
                    placeholder="Why do you want to volunteer with us?"
                  ></textarea>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="group w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-5 px-8 rounded-xl overflow-hidden transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                <span className="flex items-center justify-center gap-2 text-lg">
                  <Send className="w-6 h-6 group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                  Submit Application
                </span>
              </button>
            </div>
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
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Events;