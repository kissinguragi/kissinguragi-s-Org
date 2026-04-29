import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Navigation, Clock, CreditCard, ArrowLeft, Car, Home, Search, ChevronRight, User, Sparkles, Send, Bot, Gift, Phone, ShieldCheck } from 'lucide-react';
import { GoogleGenAI, Type, FunctionDeclaration } from '@google/genai';
import { cn } from '../lib/utils';

interface CustomerBookingViewProps {
  onBackToAdmin: () => void;
}

export function CustomerBookingView({ onBackToAdmin }: CustomerBookingViewProps) {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [step, setStep] = useState<'signup' | 'profile_setup' | 'search' | 'select' | 'confirm'>('signup');
  const [selectedRide, setSelectedRide] = useState<string | null>(null);
  const [bookingMode, setBookingMode] = useState<'manual' | 'ai'>('manual');
  const [activeTab, setActiveTab] = useState<'home' | 'rewards' | 'profile'>('home');

  // Signup form state
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '' });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate signup
    setStep('profile_setup');
  };

  // Profile form state
  const [profileData, setProfileData] = useState({ 
    phone: '', 
    carModel: '', 
    carPlate: '', 
    carColour: '',
    transmission: 'auto' as 'auto' | 'manual',
    emergencyContact: '' 
  });

  const handleProfileComplete = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate profile completion
    setStep('search');
  };

  // AI Chat State
  const [chatLog, setChatLog] = useState<{role: 'user'|'ai', text: string}[]>([
    { role: 'ai', text: 'Hi! I can help you book a ride. Where do you want to go?' }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatLog, isTyping]);

  const handleAiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim() || isTyping) return;
    
    const userText = aiInput.trim();
    setChatLog(prev => [...prev, {role: 'user', text: userText}]);
    setAiInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const searchRideDecl: FunctionDeclaration = {
        name: "searchRide",
        description: "Search for a ride when both pickup and dropoff locations are clearly specified.",
        parameters: {
          type: Type.OBJECT,
          properties: {
            pickup: { type: Type.STRING, description: "The pickup address or location." },
            dropoff: { type: Type.STRING, description: "The destination address or location." }
          },
          required: ["pickup", "dropoff"]
        }
      };

      const history = chatLog.map(c => `${c.role === 'user' ? 'User' : 'Assistant'}: ${c.text}`).join('\n');
      const prompt = `You are a helpful ride-booking assistant. The business operates strictly only in Singapore.
Here is the conversation history:
${history}
User: ${userText}

If you have both the pickup and dropoff locations from the user, call the searchRide function.
If you need more information (e.g., they only provided one location), politely ask them for the missing information. Make your response brief and conversational.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-preview",
        contents: prompt,
        config: {
          tools: [{ functionDeclarations: [searchRideDecl] }],
        }
      });

      if (response.functionCalls && response.functionCalls.length > 0) {
        const call = response.functionCalls[0];
        if (call.name === 'searchRide') {
          const { pickup: p, dropoff: d } = call.args as any;
          setPickup(String(p));
          setDropoff(String(d));
          setChatLog(prev => [...prev, {role: 'ai', text: `Got it! Searching for rides from ${p} to ${d}...`}]);
          setTimeout(() => {
            setStep('select');
            setBookingMode('manual');
          }, 1500);
        }
      } else {
        setChatLog(prev => [...prev, {role: 'ai', text: response.text || "I'm not sure I understood."}]);
      }
    } catch(err) {
      console.error(err);
      setChatLog(prev => [...prev, {role: 'ai', text: "Sorry, I'm having trouble connecting right now."}]);
    } finally {
      setIsTyping(false);
    }
  };

  const rideOptions = [
    { id: 'standard', name: 'Standard', time: '4 min', price: 15.50, seats: 4, icon: Car },
    { id: 'premium', name: 'Premium', time: '6 min', price: 28.00, seats: 4, icon: Car },
    { id: 'xl', name: 'SUV XL', time: '8 min', price: 35.00, seats: 6, icon: Car },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col font-sans relative">
      {/* Dev-only back button */}
      <button 
        onClick={onBackToAdmin}
        className="fixed top-4 right-4 z-50 bg-zinc-800 text-pink-500 px-4 py-2 rounded-full text-sm font-medium shadow-[0_0_15px_rgba(236,72,153,0.3)] hover:bg-zinc-700 transition-colors"
      >
        Exit App View
      </button>

      {/* Mobile App Container */}
      <div className="flex-1 w-full max-w-md mx-auto bg-zinc-900 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden flex flex-col">
        {step === 'signup' && (
          <div className="flex-1 flex flex-col p-8 justify-center overflow-y-auto">
            <div className="mb-12 text-center shrink-0">
              <div className="w-20 h-20 bg-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(236,72,153,0.5)] rotate-12">
                <Car className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">NEXUS</h1>
              <p className="text-zinc-400">Singapore's Premium Valet Service</p>
            </div>

            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full bg-zinc-800 border-zinc-700 text-white rounded-xl py-3.5 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all placeholder-zinc-600 border"
                  value={signupData.name}
                  onChange={e => setSignupData({...signupData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="john@example.com"
                  className="w-full bg-zinc-800 border-zinc-700 text-white rounded-xl py-3.5 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all placeholder-zinc-600 border"
                  value={signupData.email}
                  onChange={e => setSignupData({...signupData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full bg-zinc-800 border-zinc-700 text-white rounded-xl py-3.5 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all placeholder-zinc-600 border"
                  value={signupData.password}
                  onChange={e => setSignupData({...signupData, password: e.target.value})}
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-pink-500 text-white rounded-xl font-bold text-lg mt-6 hover:bg-pink-600 shadow-[0_0_25px_rgba(236,72,153,0.4)] transition-all active:scale-[0.98]"
              >
                Create Account
              </button>
            </form>

            <p className="mt-8 text-center text-zinc-500 text-sm">
              Already have an account? <span className="text-pink-500 font-semibold cursor-pointer hover:underline" onClick={() => setStep('search')}>Log In</span>
            </p>
          </div>
        )}

        {step === 'profile_setup' && (
          <div className="flex-1 flex flex-col p-8 overflow-y-auto">
            <div className="mb-8 text-center shrink-0">
               <div className="w-16 h-16 bg-pink-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-pink-500/20">
                <User className="w-8 h-8 text-pink-500" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">Complete Profile</h2>
              <p className="text-zinc-400 text-sm">Tell us a bit more to get started</p>
            </div>

            <form onSubmit={handleProfileComplete} className="space-y-4 flex-1">
              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">Phone Number</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-medium">+65</span>
                  <input 
                    type="tel" 
                    required
                    placeholder="8123 4567"
                    className="w-full bg-zinc-800 border-zinc-700 text-white rounded-xl py-3.5 pl-14 pr-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all placeholder-zinc-600 border"
                    value={profileData.phone}
                    onChange={e => setProfileData({...profileData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">Car Model (For Valet)</label>
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    required
                    placeholder="Tesla Model 3"
                    className="w-full bg-zinc-800 border-zinc-700 text-white rounded-xl py-3.5 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all placeholder-zinc-600 border"
                    value={profileData.carModel}
                    onChange={e => setProfileData({...profileData, carModel: e.target.value})}
                  />
                  <input 
                    type="text" 
                    required
                    placeholder="Midnight Silver"
                    className="w-full bg-zinc-800 border-zinc-700 text-white rounded-xl py-3.5 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all placeholder-zinc-600 border"
                    value={profileData.carColour}
                    onChange={e => setProfileData({...profileData, carColour: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">Transmission Type</label>
                <div className="flex p-1 bg-zinc-800 border border-zinc-700 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setProfileData({...profileData, transmission: 'auto'})}
                    className={cn(
                      "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
                      profileData.transmission === 'auto' ? "bg-zinc-900 text-pink-500 shadow-sm" : "text-zinc-500 hover:text-zinc-400"
                    )}
                  >
                    Automatic
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfileData({...profileData, transmission: 'manual'})}
                    className={cn(
                      "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
                      profileData.transmission === 'manual' ? "bg-zinc-900 text-pink-500 shadow-sm" : "text-zinc-500 hover:text-zinc-400"
                    )}
                  >
                    Manual
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">Car Plate Number</label>
                <input 
                  type="text" 
                  required
                  placeholder="SBA 1234 A"
                  className="w-full bg-zinc-800 border-zinc-700 text-white rounded-xl py-3.5 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all placeholder-zinc-600 border uppercase"
                  value={profileData.carPlate}
                  onChange={e => setProfileData({...profileData, carPlate: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">Emergency Contact</label>
                <input 
                  type="tel" 
                  required
                  placeholder="9123 4567"
                  className="w-full bg-zinc-800 border-zinc-700 text-white rounded-xl py-3.5 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all placeholder-zinc-600 border"
                  value={profileData.emergencyContact}
                  onChange={e => setProfileData({...profileData, emergencyContact: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-pink-500 text-white rounded-xl font-bold text-lg mt-8 hover:bg-pink-600 shadow-[0_0_25px_rgba(236,72,153,0.4)] transition-all active:scale-[0.98]"
              >
                Complete Setup
              </button>
            </form>
          </div>
        )}

        {step === 'search' && activeTab === 'home' && (
          <div className="flex-1 flex flex-col pt-8 pb-4 px-4 overflow-y-auto">
            <div className="flex items-center bg-zinc-950 p-1 rounded-full mb-6 max-w-[240px] mx-auto w-full shrink-0 border border-zinc-800">
              <button 
                onClick={() => setBookingMode('manual')}
                className={cn("flex-1 py-2 rounded-full text-sm font-medium transition-colors", bookingMode === 'manual' ? "bg-pink-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.4)]" : "text-zinc-400 hover:text-zinc-200")}
              >
                Standard
              </button>
              <button 
                onClick={() => setBookingMode('ai')}
                className={cn("flex flex-1 items-center justify-center py-2 rounded-full text-sm font-medium transition-colors", bookingMode === 'ai' ? "bg-pink-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.4)]" : "text-zinc-400 hover:text-zinc-200")}
              >
                <Sparkles className="w-3.5 h-3.5 mr-1.5" /> AI Assist
              </button>
            </div>

            <h1 className="text-3xl font-bold text-white mb-6 px-2">Where to?</h1>
            
            {bookingMode === 'manual' ? (
              <div className="bg-zinc-800/50 rounded-2xl p-4 shadow-sm border border-zinc-800 flex-1 flex flex-col relative">
                <div className="absolute left-[31px] top-[40px] bottom-auto h-[48px] w-0.5 bg-zinc-700 z-0"></div>
                
                <div className="flex items-center mb-4 relative z-10">
                  <div className="w-8 h-8 rounded-full bg-pink-500/20 text-pink-500 flex items-center justify-center flex-shrink-0 border border-pink-500/30">
                    <Navigation className="w-4 h-4" />
                  </div>
                  <div className="ml-3 flex-1">
                    <input
                      type="text"
                      className="w-full bg-transparent border-none text-white font-medium placeholder-zinc-500 focus:outline-none focus:ring-0 text-lg"
                      placeholder="Current Location"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex items-center mb-6 relative z-10">
                  <div className="w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(236,72,153,0.5)]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="ml-3 flex-1">
                    <input
                      type="text"
                      className="w-full bg-transparent border-none text-white font-medium placeholder-zinc-500 focus:outline-none focus:ring-0 text-lg"
                      placeholder="Search destination"
                      value={dropoff}
                      onChange={(e) => setDropoff(e.target.value)}
                    />
                  </div>
                </div>

                {/* Recent places */}
                <div className="mt-4 flex-1">
                  <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-3 px-2">Recent Places</h3>
                  <ul className="space-y-1">
                    <li 
                      className="flex items-center p-3 hover:bg-zinc-800 rounded-xl cursor-pointer transition-colors"
                      onClick={() => { setDropoff('Changi Airport Terminal 1'); setStep('select'); }}
                    >
                      <div className="w-10 h-10 bg-zinc-950 rounded-full flex items-center justify-center text-pink-500 mr-3 border border-zinc-800">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-white">Changi Airport Term 1</p>
                        <p className="text-sm text-zinc-400">Airport Blvd, Singapore 819642</p>
                      </div>
                    </li>
                    <li 
                      className="flex items-center p-3 hover:bg-zinc-800 rounded-xl cursor-pointer transition-colors"
                      onClick={() => { setDropoff('Home'); setStep('select'); }}
                    >
                      <div className="w-10 h-10 bg-zinc-950 rounded-full flex items-center justify-center text-pink-500 mr-3 border border-zinc-800">
                        <Home className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-white">Home</p>
                        <p className="text-sm text-zinc-400">Blk 231, Ang Mo Kio Ave 3</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <button 
                  className="w-full mt-auto py-4 bg-pink-500 text-white rounded-xl font-medium text-lg hover:bg-pink-600 shadow-[0_0_20px_rgba(236,72,153,0.3)] transition-all disabled:opacity-50 disabled:shadow-none"
                  onClick={() => setStep('select')}
                  disabled={!dropoff}
                >
                  Request Valet Driver
                </button>
              </div>
            ) : (
              <div className="flex-1 flex flex-col bg-zinc-800/50 rounded-2xl border border-zinc-800 overflow-hidden shadow-sm">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatLog.map((msg, i) => (
                    <div key={i} className={cn("flex items-end max-w-[85%]", msg.role === 'user' ? "ml-auto flex-row-reverse" : "")}>
                      <div className={cn("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border", msg.role === 'user' ? "bg-pink-600 text-white ml-2 border-pink-500" : "bg-zinc-950 text-pink-500 mr-2 border-zinc-700")}>
                        {msg.role === 'user' ? <User className="w-4 h-4"/> : <Bot className="w-4 h-4"/>}
                      </div>
                      <div className={cn("p-3 rounded-2xl text-sm", msg.role === 'user' ? "bg-pink-500 text-white rounded-br-none shadow-[0_0_10px_rgba(236,72,153,0.3)]" : "bg-zinc-900 border border-zinc-800 text-white rounded-bl-none shadow-sm")}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex items-end max-w-[85%]">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-zinc-950 text-pink-500 mr-2 border border-zinc-700">
                        <Bot className="w-4 h-4"/>
                      </div>
                      <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-2xl rounded-bl-none shadow-sm flex items-center space-x-1.5 h-[44px]">
                        <div className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce" style={{animationDelay: "150ms"}}></div>
                        <div className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce" style={{animationDelay: "300ms"}}></div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>
                <div className="p-3 bg-zinc-900 border-t border-zinc-800">
                  <form onSubmit={handleAiSubmit} className="relative flex items-center">
                    <input 
                      type="text" 
                      value={aiInput}
                      onChange={e => setAiInput(e.target.value)}
                      placeholder="e.g., Get me a ride to the airport"
                      className="w-full bg-zinc-800 border-transparent text-white focus:bg-zinc-800 focus:ring-2 focus:ring-pink-500 focus:border-transparent rounded-full py-2.5 pl-4 pr-12 text-sm transition-colors placeholder-zinc-500"
                    />
                    <button 
                      type="submit" 
                      disabled={!aiInput.trim() || isTyping}
                      className="absolute right-1.5 w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center disabled:opacity-50 transition-opacity shadow-[0_0_10px_rgba(236,72,153,0.4)]"
                    >
                      <Send className="w-3.5 h-3.5 -ml-0.5 shadow-sm" />
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 'search' && activeTab === 'rewards' && (
          <div className="flex-1 flex flex-col pt-8 pb-4 px-4 overflow-y-auto items-center justify-center text-center">
            <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center border-2 border-pink-500/30 mb-6 shadow-[0_0_30px_rgba(236,72,153,0.15)]">
               <Gift className="w-10 h-10 text-pink-500" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Nexus Rewards</h1>
            <p className="text-zinc-400 max-w-[240px]">You have 0 points. Complete rides to earn points and claim free rides!</p>
          </div>
        )}

        {step === 'search' && activeTab === 'profile' && (
          <div className="flex-1 flex flex-col pt-8 pb-4 px-4 overflow-y-auto">
            <h1 className="text-3xl font-bold text-white mb-6 px-2">Profile</h1>
            
            <div className="flex items-center space-x-4 mb-8 px-2">
              <div className="w-20 h-20 rounded-full bg-zinc-800 border-2 border-pink-500 overflow-hidden shadow-[0_0_15px_rgba(236,72,153,0.3)]">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=27272a" alt="User Avatar" className="w-full h-full object-cover" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Guest User</h2>
                <p className="text-zinc-400">guest@nexus.io</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-zinc-800/50 rounded-2xl p-4 border border-zinc-800 shadow-sm cursor-pointer hover:bg-zinc-800 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-zinc-950 text-pink-500 flex items-center justify-center border border-zinc-800 mr-3">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">Payment Methods</h3>
                      <p className="text-sm text-zinc-400">Manage your cards & wallets</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-500" />
                </div>
              </div>

              <div className="bg-zinc-800/50 rounded-2xl p-4 border border-zinc-800 shadow-sm cursor-pointer hover:bg-zinc-800 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-zinc-950 text-pink-500 flex items-center justify-center border border-zinc-800 mr-3">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">Ride History</h3>
                      <p className="text-sm text-zinc-400">View past trips and receipts</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-500" />
                </div>
              </div>

              <div className="bg-zinc-800/50 rounded-2xl p-4 border border-zinc-800 shadow-sm cursor-pointer hover:bg-zinc-800 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-zinc-950 text-pink-500 flex items-center justify-center border border-zinc-800 mr-3">
                      <Home className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">Saved Places</h3>
                      <p className="text-sm text-zinc-400">Home, Work, and more</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-500" />
                </div>
              </div>
            </div>

            <button className="mt-8 py-4 w-full bg-zinc-800 text-zinc-300 font-medium rounded-xl hover:bg-zinc-700 transition-colors">
              Log Out
            </button>
          </div>
        )}

        {/* Bottom Navigation */}
        {step === 'search' && (
          <div className="bg-zinc-950 border-t border-zinc-900 flex justify-around items-center pt-3 pb-6 px-2 shrink-0">
            <button 
              onClick={() => setActiveTab('home')}
              className={cn("flex flex-col items-center justify-center transition-colors", activeTab === 'home' ? 'text-pink-500 drop-shadow-[0_0_5px_rgba(236,72,153,0.5)]' : 'text-zinc-500 hover:text-zinc-300')}
            >
              <Home className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">Home</span>
            </button>
            <button 
              onClick={() => setActiveTab('rewards')}
              className={cn("flex flex-col items-center justify-center transition-colors", activeTab === 'rewards' ? 'text-pink-500 drop-shadow-[0_0_5px_rgba(236,72,153,0.5)]' : 'text-zinc-500 hover:text-zinc-300')}
            >
              <Gift className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">Rewards</span>
            </button>
            <button 
              onClick={() => setActiveTab('profile')}
              className={cn("flex flex-col items-center justify-center transition-colors", activeTab === 'profile' ? 'text-pink-500 drop-shadow-[0_0_5px_rgba(236,72,153,0.5)]' : 'text-zinc-500 hover:text-zinc-300')}
            >
              <User className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">Profile</span>
            </button>
          </div>
        )}

        {step === 'select' && (
          <div className="flex-1 flex flex-col">
            {/* Map Placeholder */}
            <div className="h-64 bg-zinc-800 relative border-b border-zinc-700">
              <img src="https://api.dicebear.com/7.x/shapes/svg?seed=map&backgroundColor=27272a" alt="Map View" className="w-full h-full object-cover opacity-50 contrast-125" />
              <button 
                onClick={() => setStep('search')}
                className="absolute top-4 left-4 w-10 h-10 bg-zinc-900 border border-zinc-700 rounded-full shadow-md flex items-center justify-center text-pink-500 hover:bg-zinc-800 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              {/* Fake route line */}
              <div className="absolute top-1/2 left-1/4 right-1/4 h-1 bg-pink-500/80 rounded-full transform -translate-y-1/2 rotate-12 drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]"></div>
              <div className="absolute top-[45%] left-1/4 w-4 h-4 bg-zinc-900 border-4 border-pink-500 rounded-full transform -translate-y-1/2 -translate-x-1/2 shadow-[0_0_10px_rgba(236,72,153,0.5)]"></div>
              <div className="absolute top-[55%] right-1/4 w-5 h-5 bg-pink-500 flex items-center justify-center rounded-full transform -translate-y-1/2 translate-x-1/2 shadow-[0_0_10px_rgba(236,72,153,0.6)]">
                <MapPin className="w-3 h-3 text-white" />
              </div>
            </div>

            <div className="flex-1 bg-zinc-900 rounded-t-3xl -mt-6 relative z-10 shadow-[0_-8px_30px_rgb(0,0,0,0.5)] flex flex-col p-4 border-t border-zinc-800">
              <div className="w-12 h-1.5 bg-zinc-700 rounded-full mx-auto mb-6"></div>
              
              <h2 className="text-xl font-bold text-white mb-4">Select a ride</h2>
              
              <div className="flex-1 overflow-y-auto space-y-3 pb-24">
                {rideOptions.map((ride) => (
                  <div 
                    key={ride.id}
                    onClick={() => setSelectedRide(ride.id)}
                    className={cn(
                      "flex items-center p-4 border rounded-2xl cursor-pointer transition-all",
                      selectedRide === ride.id ? "border-pink-500 bg-zinc-800 ring-1 ring-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.15)]" : "border-zinc-800 hover:border-pink-500/50"
                    )}
                  >
                    <div className="w-16 h-16 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <ride.icon className="w-8 h-8 text-pink-500 drop-shadow-[0_0_5px_rgba(236,72,153,0.5)]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white text-lg flex items-center">
                        {ride.name}
                        <div className="ml-2 flex items-center text-sm text-zinc-400 font-normal">
                          <User className="w-3.5 h-3.5 mr-0.5" /> {ride.seats}
                        </div>
                      </h3>
                      <p className="text-sm text-zinc-400 flex items-center mt-0.5">
                        <Clock className="w-3.5 h-3.5 mr-1" /> {ride.time} away
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white text-xl">${ride.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 bg-zinc-900 border-t border-zinc-800">
                <div className="flex items-center mb-4 text-sm font-medium text-zinc-300 bg-zinc-800 p-3 rounded-xl border border-zinc-700">
                  <CreditCard className="w-5 h-5 mr-3 text-pink-500" />
                  <span className="flex-1">•••• 4242</span>
                  <ChevronRight className="w-5 h-5 text-zinc-500" />
                </div>
                <button 
                  className="w-full py-4 bg-pink-500 text-white rounded-xl font-medium text-lg hover:bg-pink-600 shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-all disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed"
                  onClick={() => setStep('confirm')}
                  disabled={!selectedRide}
                >
                  Confirm {selectedRide ? rideOptions.find(r => r.id === selectedRide)?.name : 'Ride'}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'confirm' && (
          <div className="flex-1 flex flex-col bg-zinc-950 text-white p-6 justify-center items-center text-center relative">
            <button 
                onClick={() => setStep('select')}
                className="absolute top-6 left-6 w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-pink-500 hover:bg-zinc-800 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="w-24 h-24 bg-pink-500 rounded-full flex items-center justify-center mb-8 relative after:absolute after:inset-0 after:rounded-full after:border-4 after:border-pink-500/50 after:animate-ping shadow-[0_0_30px_rgba(236,72,153,0.6)]">
              <MapPin className="w-10 h-10 text-white" />
            </div>
            
            <h2 className="text-3xl font-bold mb-4 text-white">Finding your driver</h2>
            <p className="text-zinc-400 text-lg mb-12">Checking nearby vehicles...</p>
            
            <div className="w-full max-w-xs space-y-4">
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-pink-500 w-2/3 animate-pulse shadow-[0_0_10px_rgba(236,72,153,0.8)]"></div>
              </div>
              <p className="text-sm text-zinc-500">Connecting you with a {rideOptions.find(r => r.id === selectedRide)?.name}</p>
            </div>
            
            <button 
              className="absolute bottom-10 py-4 px-8 bg-zinc-900 border border-zinc-800 text-pink-500 rounded-full font-medium text-lg hover:bg-zinc-800 transition-colors"
              onClick={() => setStep('search')}
            >
              Cancel Request
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
