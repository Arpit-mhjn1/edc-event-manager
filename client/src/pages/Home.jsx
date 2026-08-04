import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Users, Rocket, Globe, ArrowRight, Quote } from 'lucide-react';
import edcLogo from '../assets/EDC.jpeg';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-primary-600 selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <img src={edcLogo} alt="EDC Logo" className="h-10 w-10 object-contain rounded-full shadow-sm" />
              <span className="font-bold text-xl text-gray-900 tracking-tight">Entrepreneurship Development Cell<span className="text-primary-600">, AGC</span></span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">Login</Link>
              <Link to="/register" className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-semibold rounded-full text-white bg-primary-600 hover:bg-primary-600/90 shadow-md shadow-primary-600/30 transition-all hover:-translate-y-0.5">
                Register
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div 
        className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gray-900"
        style={{
          backgroundImage: "url('/hero-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/70 -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white font-semibold text-sm mb-8 animate-fade-in-up border border-white/20">
            <Rocket className="h-4 w-4" /> Welcome to the Entrepreneurship Development Cell
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-8 leading-[1.1]">
            Igniting Innovation at <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-green-400">
              Amritsar Group of Colleges
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-200 mx-auto mb-10 leading-relaxed">
            We transform bold ideas into viable startups by providing the resources, mentorship, and network you need to succeed.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register" className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-bold rounded-full text-white bg-primary-600 hover:bg-primary-500 shadow-xl shadow-primary-600/30 transition-all hover:-translate-y-1 gap-2">
              Start Your Journey <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* About Us */}
      <section className="py-20 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            The <strong className="text-gray-900">Entrepreneurship Development Cell (EDC)</strong> is a student-driven initiative dedicated to fostering a culture of innovation and leadership. We believe that every student has the potential to be a changemaker. Our ecosystem bridges the gap between academic learning and real-world business, equipping aspiring founders with the technical and entrepreneurial skills required to thrive in today’s digital economy.
          </p>
        </div>
      </section>

      {/* What We Offer (Core Pillars) */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How We Support Your Journey</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">Our four core pillars designed to take your idea from concept to reality.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Pillar 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-600/20 transition-all group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-primary-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Code className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Skill-Building Workshops</h3>
              <p className="text-gray-600 leading-relaxed">Hands-on sessions covering everything from full-stack development and AI automation to business model design.</p>
            </div>
            
            {/* Pillar 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-600/20 transition-all group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-primary-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Mentorship</h3>
              <p className="text-gray-600 leading-relaxed">Direct access to industry professionals, seasoned founders, and technical experts who can guide your project from prototype to launch.</p>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-600/20 transition-all group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-primary-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Rocket className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Incubation & Funding</h3>
              <p className="text-gray-600 leading-relaxed">Connect with investors and secure seed funding or cloud credits to build out your minimum viable product (MVP).</p>
            </div>

            {/* Pillar 4 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-600/20 transition-all group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-primary-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Globe className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Networking Opportunities</h3>
              <p className="text-gray-600 leading-relaxed">Participate in hackathons, panel discussions, and inter-college delegations to build a strong professional network.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Note */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Messages from Leadership</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            <div className="bg-gray-50 rounded-3xl p-10">
              <Quote className="h-10 w-10 text-primary-900 fill-primary-900 mb-6" />
              <blockquote className="text-lg text-gray-700 italic leading-relaxed mb-8">
                "Innovation starts with a single step—a willingness to solve a problem and build something new. At EDC, our goal is to provide a launchpad for your creativity. Whether you are coding a new mobile app, training a machine learning model, or conceptualizing a unique service, we are here to support your vision and help you scale it."
              </blockquote>
              <div>
                <div className="font-bold text-gray-900 text-xl">Er. Atul Mahajan</div>
                <div className="text-primary-600 font-medium">Incharge, Entrepreneurship Development Cell</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-3xl p-10">
              <Quote className="h-10 w-10 text-primary-900 fill-primary-900 mb-6" />
              <blockquote className="text-lg text-gray-700 italic leading-relaxed mb-8">
                "The future belongs to those who build it. Every groundbreaking app, platform, or business starts with the courage to solve a single problem. Don't just adapt to the world as it is—create the solutions of tomorrow. Bring your ambition, and let's turn your blueprints into reality."
              </blockquote>
              <div>
                <div className="font-bold text-gray-900 text-xl">Arpit Mahajan</div>
                <div className="text-primary-600 font-medium">President, Entrepreneurship Development Cell</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Gallery</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-16">
            A glimpse into the workshops, hackathons, and sessions we've conducted to foster innovation.
          </p>
          <div className="relative flex overflow-hidden py-4 group/marquee">
            <div className="flex w-max animate-marquee-ltr gap-4 hover:[animation-play-state:paused]">
              {[...Array(2)].map((_, setIndex) => (
                <div key={setIndex} className="flex gap-4">
                  {[...Array(21)].map((_, i) => (
                    <div key={i} className="group relative w-64 h-64 md:w-80 md:h-80 shrink-0 overflow-hidden rounded-2xl bg-gray-100 shadow-md hover:shadow-xl transition-all">
                      <img 
                        src={`/gallery/event-${i + 1}.jpeg`} 
                        alt={`EDC Event ${i + 1}`} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                        <span className="p-4 text-white font-medium text-sm">Event {i + 1}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events (Dynamic Section) */}
      <section className="py-24 bg-primary-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6">What’s Next at EDC</h2>
          <p className="text-xl text-white/90 mb-10">
            Login or Signup to find out the latest updates, register for upcoming hackathons, and join exclusive workshops.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/login" className="px-8 py-3.5 rounded-full bg-white text-primary-600 font-bold shadow-lg hover:scale-105 transition-transform">
              Member Login
            </Link>
            <Link to="/register" className="px-8 py-3.5 rounded-full border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-colors">
              Create Account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer / Contact Section */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">Let’s Build the Future Together</h2>
            <p className="text-gray-400 mb-6">Ready to take the next step? Reach out to us!!</p>
            
            <div className="space-y-2 text-sm text-gray-300">
              <p><strong className="text-white">Email:</strong> edcellagc@gmail.com</p>
              <p><strong className="text-white">Location:</strong> EDC Workspace, Amritsar Group of Colleges</p>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
            <a href="https://www.instagram.com/edc.agc?igsh=dmZpN21qdW44eDVk" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-primary-600 transition-colors text-white group">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 group-hover:scale-110 transition-transform"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Arpit Website & App Studio</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
