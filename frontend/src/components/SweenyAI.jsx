import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

// ─── KNOWLEDGE BASE ──────────────────────────────────────────────────────────
const knowledgeBase = [
    // Platform FAQs
    { q: ['what is petcare', 'about petcare', 'platform', 'what is this'], a: 'PetCare is an Indian multi-vendor marketplace connecting pet parents with verified vendors offering food, healthcare, grooming, toys, and veterinary services for dogs, cats, birds, small pets, and aquatic animals.' },
    { q: ['how to register', 'sign up', 'create account', 'join', 'how to join'], a: 'Click "Sign Up" in the top right corner. Fill in your name, email, password and choose your account type — Customer (pet parent) or Vendor (seller/service provider).' },
    { q: ['how to login', 'log in', 'sign in'], a: 'Click "Log In" in the top navigation. Enter your email and password. If you forgot your password, please contact support.' },
    { q: ['vendor', 'become vendor', 'sell on petcare', 'vendor onboard', 'how to sell'], a: 'To become a vendor, go to the Sign Up page and select "Vendor / Service Provider" from the Account Type dropdown. Once registered, you can list your products and services on the platform.' },
    { q: ['pet', 'add pet', 'pet profile', 'my pet'], a: 'You can add your pet profiles after logging in. We support Dogs, Cats, Birds, Small Pets, and Aquatic animals. Each profile can include breed, age, health conditions, and a photo.' },
    { q: ['brands', 'top brands', 'partner brands'], a: 'PetCare partners with top brands including Purina, Royal Canin, Pedigree, Himalaya, Farmina, and Drools. More brands are onboarded regularly!' },
    { q: ['services', 'what services', 'what do you offer'], a: 'We offer: Veterinary Nutrition, Verified Specialists, 24/7 Telehealth, Premium Grooming & Spa, Behavioral Training, Pet Supplies, Experience Centers, Pet Events & Community, and Physiotherapy & Rehab.' },
    { q: ['order', 'place order', 'how to buy', 'purchase', 'shopping'], a: 'Browse products on the platform, add your desired items to your cart, and proceed to checkout. You\'ll receive an invoice PDF after each successful order.' },
    { q: ['invoice', 'receipt', 'billing', 'pdf invoice'], a: 'After every order, an invoice PDF is automatically generated. You can download it directly from your order history.' },
    { q: ['notification', 'notifications', 'alerts'], a: 'Stay updated with the bell icon in the header (visible when logged in). It shows unread notifications with timestamps. Click each to mark as read.' },
    { q: ['location', 'city', 'pincode', 'delivery area'], a: 'Click the location pin in the header to set your city or pincode for delivery. This helps show nearby vendors and accurate delivery options.' },
    { q: ['payment', 'how to pay', 'payment method'], a: 'PetCare supports multiple payment options. UPI, card payments, and cash on delivery options are available at checkout. Razorpay integration is coming soon.' },
    { q: ['grooming', 'groom', 'spa'], a: 'We offer Premium Grooming & Spa services. You can book luxury mobile grooming that comes directly to your door using only organic shampoos and treatments.' },
    { q: ['vet', 'veterinary', 'doctor', 'telehealth', 'consultation'], a: 'Access 24/7 Telehealth services from certified veterinarians directly through the dashboard. Emergency consultations are available round the clock.' },
    { q: ['food', 'pet food', 'nutrition'], a: 'Browse premium food products from top brands like Royal Canin, Purina, and Drools. Filter by your pet type for tailored recommendations.' },
    { q: ['dog', 'dogs', 'dog food', 'dog care'], a: 'We have a dedicated Dogs category with food, healthcare products, grooming, and training services from top certified brands.' },
    { q: ['cat', 'cats', 'cat food', 'cat care'], a: 'We have a full Cats category with specialized nutrition, grooming, and healthcare products from brands like Royal Canin and Himalaya.' },
    { q: ['contact', 'support', 'help', 'customer support'], a: 'Our support team is available via email at support@petcare.in. You can also reach us at +91 98765 43210 or via the contact form in the footer.' },
    { q: ['media', 'upload photo', 'image upload', 'profile photo'], a: 'You can upload profile pictures for yourself, your pets, and products using our secure Media Upload API. Supported formats: JPG, PNG, GIF.' },
    { q: ['delivery', 'shipping', 'how long'], a: 'Delivery typically takes 2–5 business days depending on your location. Express delivery is available in select cities.' },
    { q: ['return', 'refund', 'return policy'], a: 'We offer a 7-day return policy for most products. Perishable items like food are non-returnable. Contact support@petcare.in to initiate a return.' },
    { q: ['app', 'mobile app', 'android', 'ios'], a: 'A mobile app is part of our upcoming roadmap for Android and iOS. Stay tuned for announcements!' },
    { q: ['event', 'pet event', 'community', 'meetup'], a: 'PetCare hosts Pet Events & Community meetups across major Indian cities. Check the Events section on the platform for upcoming activities.' },
];

function getSweenyResponse(input) {
    const text = input.toLowerCase().trim();

    // Greetings
    if (/^(hi|hello|hey|good morning|good evening|howdy|sup)/.test(text)) {
        return "Hello! 👋 I'm **Sweeny AI**, your PetCare assistant! I can help you with platform features, orders, pet care tips, vendor questions, and more. What would you like to know?";
    }

    // Goodbye
    if (/^(bye|goodbye|see you|ttyl|thanks|thank you|ok thanks)/.test(text)) {
        return "Thank you for chatting! 🐾 Feel free to come back anytime. Have a wonderful day with your furry friends! 🐶🐱";
    }

    // How are you
    if (/how are you|how r u|how do you do/.test(text)) {
        return "I'm doing great, thanks for asking! 😊 I'm here and ready to help with anything about PetCare or general questions. What's on your mind?";
    }

    // Search knowledge base
    for (const item of knowledgeBase) {
        if (item.q.some(keyword => text.includes(keyword))) {
            return item.a;
        }
    }

    // General pet questions
    if (/dog|puppy|breed|labrador|golden retriever|beagle/.test(text)) {
        return "Dogs are wonderful companions! 🐶 PetCare offers dedicated food, healthcare, grooming, and training for all dog breeds. Would you like help finding something specific?";
    }
    if (/cat|kitten|feline|persian|siamese/.test(text)) {
        return "Cats are amazing! 🐱 We carry specialized nutrition, grooming, and healthcare for all cat breeds. Would you like to browse our cat products?";
    }
    if (/fish|aquarium|goldfish|betta|aquatic/.test(text)) {
        return "Aquatic pets are beautiful! 🐠 We have a dedicated Aquatic section with food, tanks, and care accessories. Check out the Shop by Pet section!";
    }

    // General helpful fallback
    const fallbacks = [
        "That's a great question! While I'm optimized for PetCare platform topics, I'd suggest checking our Help Center or contacting support@petcare.in for the best answer. 😊",
        "I'm Sweeny AI, your PetCare assistant! I'm best at answering platform questions. For this query, I'd recommend reaching out to our support team. Can I help you with something about PetCare? 🐾",
        "Hmm, I don't have a specific answer for that right now, but our support team at support@petcare.in would be happy to help! Is there anything about pets or our platform I can assist with?",
        "Great question! I'm still learning, but our human support team at +91 98765 43210 or support@petcare.in can help you with that. Meanwhile, can I tell you about our services? 🐶",
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function SweenyAI() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { from: 'sweeny', text: "Hi! 👋 I'm **Sweeny AI**, your PetCare assistant! Ask me anything about our platform, pet care, orders, brands, services, or anything else!", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef(null);

    useEffect(() => {
        if (isOpen) chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isOpen]);

    const sendMessage = (text) => {
        const userText = text || input.trim();
        if (!userText) return;

        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setMessages(prev => [...prev, { from: 'user', text: userText, time: timestamp }]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            const reply = getSweenyResponse(userText);
            setMessages(prev => [...prev, { from: 'sweeny', text: reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
            setIsTyping(false);
        }, 700 + Math.random() * 500);
    };

    const handleKey = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const quickReplies = ['How to order?', 'Become a Vendor', 'List of Services', 'Contact Support'];

    return (
        <>
            {/* Chat Window */}
            {isOpen && (
                <div style={{
                    position: 'fixed', bottom: '90px', right: '20px', zIndex: 9999,
                    width: '360px', maxWidth: 'calc(100vw - 32px)',
                    borderRadius: '16px', overflow: 'hidden',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
                    fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column',
                    background: '#fff', animation: 'sweenySlideIn 0.3s ease'
                }}>
                    {/* Header */}
                    <div style={{ background: 'linear-gradient(135deg, #1a8a8f, #2bb5bd)', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Bot size={20} color="#fff" />
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ color: '#fff', fontWeight: 700, fontSize: '15px' }}>Sweeny AI</div>
                            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <span style={{ width: '8px', height: '8px', background: '#4ade80', borderRadius: '50%', display: 'inline-block' }} />
                                Online · Always here to help
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <X size={16} color="#fff" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div style={{ height: '340px', overflowY: 'auto', padding: '14px', background: '#f8fafb', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {messages.map((msg, i) => (
                            <div key={i} style={{ display: 'flex', flexDirection: msg.from === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-end', gap: '8px' }}>
                                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: msg.from === 'sweeny' ? 'linear-gradient(135deg, #1a8a8f, #2bb5bd)' : '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    {msg.from === 'sweeny' ? <Bot size={14} color="#fff" /> : <User size={14} color="#555" />}
                                </div>
                                <div style={{ maxWidth: '75%' }}>
                                    <div style={{
                                        padding: '10px 14px', borderRadius: msg.from === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                                        background: msg.from === 'user' ? 'linear-gradient(135deg, #1a8a8f, #2bb5bd)' : '#fff',
                                        color: msg.from === 'user' ? '#fff' : '#333',
                                        fontSize: '13.5px', lineHeight: '1.5',
                                        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                                        whiteSpace: 'pre-wrap'
                                    }}>
                                        {msg.text.split('**').map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}
                                    </div>
                                    <div style={{ fontSize: '11px', color: '#aaa', marginTop: '3px', textAlign: msg.from === 'user' ? 'right' : 'left' }}>{msg.time}</div>
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg, #1a8a8f, #2bb5bd)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Bot size={14} color="#fff" />
                                </div>
                                <div style={{ padding: '10px 14px', background: '#fff', borderRadius: '18px 18px 18px 4px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
                                    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                        {[0, 1, 2].map(n => (
                                            <span key={n} style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#1a8a8f', animation: `sweenyBounce 1.2s ${n * 0.2}s infinite` }} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={chatEndRef} />
                    </div>

                    {/* Quick Replies */}
                    <div style={{ padding: '8px 12px', background: '#f8fafb', display: 'flex', gap: '6px', flexWrap: 'wrap', borderTop: '1px solid #eee' }}>
                        {quickReplies.map(q => (
                            <button key={q} onClick={() => sendMessage(q)} style={{ padding: '4px 10px', borderRadius: '20px', border: '1px solid #2bb5bd', background: '#fff', color: '#1a8a8f', fontSize: '12px', cursor: 'pointer', transition: 'all 0.2s' }}
                                onMouseOver={e => { e.target.style.background = '#1a8a8f'; e.target.style.color = '#fff'; }}
                                onMouseOut={e => { e.target.style.background = '#fff'; e.target.style.color = '#1a8a8f'; }}>
                                {q}
                            </button>
                        ))}
                    </div>

                    {/* Input */}
                    <div style={{ padding: '12px', background: '#fff', borderTop: '1px solid #f0f0f0', display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={handleKey}
                            placeholder="Ask Sweeny anything..."
                            style={{ flex: 1, border: '1.5px solid #e5e7eb', borderRadius: '24px', padding: '8px 16px', fontSize: '13.5px', outline: 'none', color: '#333', background: '#f8fafb' }}
                            onFocus={e => e.target.style.borderColor = '#2bb5bd'}
                            onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                        />
                        <button
                            onClick={() => sendMessage()}
                            disabled={!input.trim()}
                            style={{ width: '38px', height: '38px', borderRadius: '50%', background: input.trim() ? 'linear-gradient(135deg, #1a8a8f, #2bb5bd)' : '#e5e7eb', border: 'none', cursor: input.trim() ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s', flexShrink: 0 }}
                        >
                            <Send size={16} color={input.trim() ? '#fff' : '#aaa'} />
                        </button>
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                title="Chat with Sweeny AI"
                style={{
                    position: 'fixed', bottom: '20px', right: '20px', zIndex: 10000,
                    width: '58px', height: '58px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #1a8a8f, #2bb5bd)',
                    border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 20px rgba(43, 181, 189, 0.5)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    animation: 'sweenyPulse 2.5s infinite'
                }}
                onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(43, 181, 189, 0.6)'; }}
                onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(43, 181, 189, 0.5)'; }}
            >
                {isOpen ? <X size={24} color="#fff" /> : <MessageCircle size={24} color="#fff" />}
                {!isOpen && messages.length > 1 && (
                    <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: '#f43f5e', color: '#fff', borderRadius: '50%', width: '20px', height: '20px', fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>
                        {messages.filter(m => m.from === 'sweeny').length}
                    </span>
                )}
            </button>

            {/* CSS Keyframes */}
            <style>{`
        @keyframes sweenySlideIn {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes sweenyPulse {
          0%, 100% { box-shadow: 0 4px 20px rgba(43,181,189,0.5); }
          50% { box-shadow: 0 4px 30px rgba(43,181,189,0.8); }
        }
        @keyframes sweenyBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `}</style>
        </>
    );
}
