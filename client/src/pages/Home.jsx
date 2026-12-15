import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Code,
  Users,
  Rocket,
  Globe,
  ArrowRight,
  Quote,
  Award,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import BrandLogo from '../components/BrandLogo';
import EventBanner from '../components/EventBanner';

const GALLERY_COUNT = 21;

const Home = () => {
  const { user } = useAuth();
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [eventsLoaded, setEventsLoaded] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    let active = true;
    const loadPublicEvents = async () => {
      try {
        const res = await api.get('/events');
        const allEvents = res.data?.data?.events || [];
        const visibleEvents = allEvents.filter((ev) => ev.status !== 'DRAFT').slice(0, 3);
        if (active) {
          setUpcomingEvents(visibleEvents);
        }
      } catch {
        // Keep section graceful if backend is asleep or unreachable
      } finally {
        if (active) {
          setEventsLoaded(true);
        }
      }
    };
    loadPublicEvents();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-primary-600 selection:text-white">
      {/* Floating Frosted Navigation */}
      <nav className="fixed w-full z-50 bg-white/85 backdrop-blur-md border-b border-gray-200/70 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 gap-4">
            <Link to="/" className="min-w-0">
              <BrandLogo
                variant="light"
                subtitle="Campus Event & EDC Management Portal"
                showSubtitle={true}
              />
            </Link>

            <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-gray-600">
              <a href="#pillars" className="hover:text-primary-600 transition-colors">Pillars</a>
              <a href="#leadership" className="hover:text-primary-600 transition-colors">Leadership</a>
              <a href="#gallery" className="hover:text-primary-600 transition-colors">Gallery</a>
              <a href="#events" className="hover:text-primary-600 transition-colors">Upcoming Events</a>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {user ? (
                <Link
                  to="/dashboard/events"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-full text-white bg-primary-600 hover:bg-primary-700 shadow-md shadow-primary-600/25 transition-all hover:-translate-y-0.5 gap-1.5"
                >
                  Dashboard <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-sm font-semibold text-gray-700 hover:text-primary-600 transition-colors px-2 py-1"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-full text-white bg-primary-600 hover:bg-primary-700 shadow-md shadow-primary-600/25 transition-all hover:-translate-y-0.5"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with fixed z-0 dark gradient scrim */}
      <section
        className="relative pt-32 pb-24 lg:pt-44 lg:pb-32 overflow-hidden bg-dark-900"
        style={{
          backgroundImage: "url('/hero-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/85 via-dark-900/70 to-primary-900/85 z-0" />
        <div className="absolute inset-0 bg-dot-grid opacity-30 z-0 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-primary-200 font-semibold text-xs sm:text-sm mb-8 border border-white/20 shadow-lg">
            <Rocket className="h-4 w-4 text-primary-400 shrink-0" />
            <span>CampusSync — Campus Event &amp; EDC Management Portal</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-[1.1]">
            Igniting Innovation at <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-200 to-green-300">
              Amritsar Group of Colleges
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base sm:text-lg md:text-xl text-gray-200 mx-auto mb-10 leading-relaxed">
            Discover workshops, register for hackathons, manage event passes, and earn verified certificates with the Entrepreneurship Development Cell.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to={user ? '/dashboard/events' : '/register'}
              className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold rounded-full text-dark-950 bg-primary-400 hover:bg-primary-200 shadow-xl shadow-primary-500/25 transition-all hover:-translate-y-1 gap-2"
            >
              {user ? 'Browse Live Events' : 'Start Your Journey'} <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href="#events"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold text-base transition-all"
            >
              Explore Events
            </a>
          </div>
        </div>
      </section>

      {/* Overlapping Floating Stats Strip */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200/80 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          <div className="p-5 text-center">
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-primary-600">20+</div>
            <div className="text-xs sm:text-sm font-medium text-gray-500 mt-1">Events Hosted</div>
          </div>
          <div className="p-5 text-center">
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-gray-900">500+</div>
            <div className="text-xs sm:text-sm font-medium text-gray-500 mt-1">Student Builders</div>
          </div>
          <div className="p-5 text-center">
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-gray-900">Instant</div>
            <div className="text-xs sm:text-sm font-medium text-gray-500 mt-1">PDF Certificates</div>
          </div>
          <div className="p-5 text-center">
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-primary-600">EDC × AGC</div>
            <div className="text-xs sm:text-sm font-medium text-gray-500 mt-1">Innovation Ecosystem</div>
          </div>
        </div>
      </div>

      {/* Who We Are */}
      <section className="py-20 bg-white mt-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-primary-50 text-primary-700 font-bold text-xs uppercase tracking-wider mb-4 border border-primary-200">
            Who We Are
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            One Portal for Campus Builders &amp; Founders
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            <strong className="text-gray-900">CampusSync</strong> powers the{' '}
            <strong className="text-gray-900">Entrepreneurship Development Cell (EDC)</strong> at Amritsar Group of Colleges—a student-driven initiative fostering innovation and leadership. Our ecosystem bridges academic learning and real-world entrepreneurship, streamlining workshops, hackathons, registrations, and verified credentials.
          </p>
        </div>
      </section>

      {/* Core Pillars — Asymmetric Bento Grid */}
      <section id="pillars" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary-100 text-primary-700 font-bold text-xs uppercase tracking-wider mb-3">
              Our Pillars
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How We Support Your Journey
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Four core pillars designed to take your idea from classroom concept to real launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Wide Featured Dark Bento Card */}
            <div className="md:col-span-2 bg-dark-900 text-white rounded-3xl p-8 sm:p-10 border border-dark-800 shadow-lg relative overflow-hidden group hover:-translate-y-1 transition-all">
              <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-primary-500/15 blur-3xl pointer-events-none" />
              <div className="flex flex-col justify-between h-full gap-6 relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary-400 text-dark-950 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Code className="h-7 w-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-primary-300 text-xs font-semibold">
                    Hands-On Labs
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold mb-3">Skill-Building Workshops &amp; Bootcamps</h3>
                  <p className="text-gray-300 leading-relaxed max-w-2xl">
                    Practical sessions covering full-stack development, AI automation, pitch storytelling, and business model design—with verified CampusSync certificates on completion.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-3 py-1 rounded-lg bg-white/10 text-xs font-medium text-gray-200">Full-Stack Dev</span>
                  <span className="px-3 py-1 rounded-lg bg-white/10 text-xs font-medium text-gray-200">AI Workflows</span>
                  <span className="px-3 py-1 rounded-lg bg-white/10 text-xs font-medium text-gray-200">Startup Strategy</span>
                </div>
              </div>
            </div>

            {/* Compact Bento Card 2 */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200/80 hover:shadow-xl hover:border-primary-500/40 transition-all group hover:-translate-y-1 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl bg-primary-50 border border-primary-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Users className="h-7 w-7 text-primary-600" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-semibold">1:1 Guidance</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-gray-900 mb-2">Expert Mentorship</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Direct access to industry professionals, alumni founders, and faculty mentors who guide your project from prototype to launch.
                </p>
              </div>
            </div>

            {/* Compact Bento Card 3 */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200/80 hover:shadow-xl hover:border-primary-500/40 transition-all group hover:-translate-y-1 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl bg-primary-50 border border-primary-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Rocket className="h-7 w-7 text-primary-600" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-semibold">MVP Support</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-gray-900 mb-2">Incubation &amp; Funding</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Connect with investors and unlock seed grants or cloud credits to turn your minimum viable product into a venture.
                </p>
              </div>
            </div>

            {/* Wide Lime Bento Card 4 */}
            <div className="md:col-span-2 bg-gradient-to-br from-primary-50 via-white to-primary-100/70 rounded-3xl p-8 sm:p-10 border border-primary-200 shadow-sm hover:shadow-xl transition-all group hover:-translate-y-1 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-bold">
                  <Globe className="h-3.5 w-3.5" />
                  <span>Community &amp; Delegations</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-gray-900">
                  Hackathons &amp; Networking Opportunities
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Compete in campus ideathons, founder panel discussions, and inter-college delegations to build lifelong collaborators.
                </p>
              </div>
              <a
                href="#gallery"
                className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-dark-900 hover:bg-dark-800 text-white text-sm font-semibold shrink-0 transition-colors gap-2 self-start sm:self-center"
              >
                See Past Events <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Note */}
      <section id="leadership" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary-50 text-primary-700 font-bold text-xs uppercase tracking-wider mb-3 border border-primary-200">
              Leadership
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
              Messages from Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-3xl p-8 sm:p-10 border border-gray-100 flex flex-col justify-between gap-8">
              <div>
                <Quote className="h-10 w-10 text-primary-600 mb-6" />
                <blockquote className="text-base sm:text-lg text-gray-700 italic leading-relaxed">
                  &ldquo;Innovation starts with a single step—a willingness to solve a problem and build something new. At EDC, our goal is to provide a launchpad for your creativity. Whether you are coding a new mobile app, training a machine learning model, or conceptualizing a unique service, we are here to support your vision and help you scale it.&rdquo;
                </blockquote>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200/80">
                <div className="w-12 h-12 rounded-2xl bg-dark-900 text-primary-400 font-display font-bold flex items-center justify-center text-base shrink-0">
                  AM
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-lg">Er. Atul Mahajan</div>
                  <div className="text-primary-600 text-sm font-medium">Incharge, Entrepreneurship Development Cell</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 sm:p-10 border border-gray-100 flex flex-col justify-between gap-8">
              <div>
                <Quote className="h-10 w-10 text-primary-600 mb-6" />
                <blockquote className="text-base sm:text-lg text-gray-700 italic leading-relaxed">
                  &ldquo;The future belongs to those who build it. Every groundbreaking app, platform, or business starts with the courage to solve a single problem. Don&apos;t just adapt to the world as it is—create the solutions of tomorrow. Bring your ambition, and let&apos;s turn your blueprints into reality.&rdquo;
                </blockquote>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200/80">
                <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white font-display font-bold flex items-center justify-center text-base shrink-0">
                  AM
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-lg">Arpit Mahajan</div>
                  <div className="text-primary-600 text-sm font-medium">President, Entrepreneurship Development Cell</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section with Lightbox */}
      <section id="gallery" className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-primary-100 text-primary-700 font-bold text-xs uppercase tracking-wider mb-3">
            Campus Moments
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Gallery
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-14">
            A glimpse into the workshops, hackathons, and sessions conducted at AGC. Click any photo to inspect it closer.
          </p>

          <div className="relative flex overflow-hidden py-4 group/marquee">
            <div className="flex w-max animate-marquee-ltr gap-4 hover:[animation-play-state:paused]">
              {[0, 1].map((setIndex) => (
                <div key={setIndex} className="flex gap-4">
                  {Array.from({ length: GALLERY_COUNT }, (_, i) => {
                    const src = `/gallery/event-${i + 1}.jpeg`;
                    return (
                      <button
                        type="button"
                        key={`${setIndex}-${i}`}
                        onClick={() => setLightboxImage({ src, label: `EDC Highlight #${i + 1}` })}
                        className="group relative w-64 h-64 md:w-80 md:h-80 shrink-0 overflow-hidden rounded-2xl bg-gray-200 shadow-md hover:shadow-xl transition-all text-left focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <img
                          src={src}
                          alt={`EDC Event ${i + 1}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                          <span className="text-white font-semibold text-sm">EDC Moment #{i + 1}</span>
                          <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                            View
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Upcoming Events & Verified Certificate Preview */}
      <section id="events" className="py-24 bg-dark-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] rounded-full bg-primary-500/15 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-400/15 border border-primary-400/30 text-primary-300 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="h-3.5 w-3.5" /> What&apos;s Next on CampusSync
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
                Upcoming Campus Events
              </h2>
              <p className="text-gray-300 mt-2 max-w-2xl">
                Reserve your seat for upcoming workshops, hackathons, and pitch nights—and unlock verified certificates on completion.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to={user ? '/dashboard/events' : '/login'}
                className="px-6 py-3 rounded-full bg-primary-400 hover:bg-primary-200 text-dark-950 font-bold text-sm shadow-lg transition-all"
              >
                {user ? 'View All Events' : 'Member Login'}
              </Link>
              {!user && (
                <Link
                  to="/register"
                  className="px-6 py-3 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
                >
                  Create Account
                </Link>
              )}
            </div>
          </div>

          {/* Live Event Cards when available */}
          {eventsLoaded && upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((ev, index) => {
                const capacity = Number(ev.capacity) || 100;
                const registered = Number(ev.registrations_count) || 0;
                const fillPct = Math.min(Math.round((registered / capacity) * 100), 100);
                return (
                  <div
                    key={ev.id}
                    className="bg-white text-gray-900 rounded-2xl overflow-hidden shadow-xl border border-white/10 group flex flex-col"
                  >
                    <EventBanner event={ev} index={index} heightClass="h-44" />
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-display text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                        {ev.title}
                      </h3>
                      <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">
                        {ev.description}
                      </p>

                      <div className="space-y-2 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <Clock size={15} className="mr-2 text-primary-600 shrink-0" />
                          <span>
                            {new Date(ev.start_time).toLocaleDateString('en-US', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <MapPin size={15} className="mr-2 text-primary-600 shrink-0" />
                          <span className="truncate">{ev.venue}</span>
                        </div>
                      </div>

                      <div className="mb-5">
                        <div className="flex justify-between text-xs font-medium text-gray-500 mb-1.5">
                          <span>Seats filled</span>
                          <span className="text-gray-900 font-semibold">
                            {registered} / {capacity}
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                          <div
                            className="h-full bg-primary-500 rounded-full transition-all"
                            style={{ width: `${fillPct}%` }}
                          />
                        </div>
                      </div>

                      <Link
                        to={user ? '/dashboard/events' : '/login'}
                        className="w-full py-3 px-4 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                      >
                        {user ? 'Manage / Register' : 'Sign in to Register'}
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white/5 border border-white/15 rounded-3xl p-8 sm:p-10 text-center max-w-3xl mx-auto">
              <p className="text-gray-200 text-lg mb-6">
                {eventsLoaded
                  ? 'New workshops and hackathons are announced regularly. Log in or register now to get instant access when registrations open.'
                  : 'Loading upcoming campus events...'}
              </p>
              <Link
                to={user ? '/dashboard/events' : '/register'}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary-400 text-dark-950 font-bold text-sm hover:bg-primary-200 transition-colors"
              >
                {user ? 'Open Events Portal' : 'Join CampusSync'} <ArrowRight size={16} />
              </Link>
            </div>
          )}

          {/* Verified Certificate Showcase Card */}
          <div className="bg-white/5 border border-white/15 rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-400/15 text-primary-300 text-xs font-semibold">
                <Award className="h-4 w-4" /> Automated Credentials
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Earn Official PDF Certificates Automatically
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Every approved participant receives a dynamic PDF certificate generated directly from CampusSync—signed by faculty &amp; EDC leadership with a unique verification code.
              </p>
              <ul className="space-y-2 text-sm text-gray-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary-400 shrink-0" />
                  <span>One-click PDF download from your student dashboard</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary-400 shrink-0" />
                  <span>Unique credential ID ready for LinkedIn &amp; resumes</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white text-gray-900 rounded-2xl p-6 border-4 border-primary-100 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <BrandLogo variant="light" subtitle="Official Credential" showSubtitle={true} size="sm" />
                  <span className="px-2.5 py-1 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-xs font-bold">
                    Verified ✓
                  </span>
                </div>
                <div className="text-center py-2 space-y-1">
                  <div className="text-[11px] uppercase tracking-widest text-primary-600 font-bold">
                    Certificate of Participation
                  </div>
                  <div className="font-display text-xl font-extrabold text-gray-900">Student Builder</div>
                  <p className="text-xs text-gray-600 max-w-md mx-auto">
                    For active participation in workshops and hackathons organized by EDC, Amritsar Group of Colleges.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs text-gray-500">
                  <div>
                    <div className="font-semibold text-gray-800">Er. Atul Mahajan</div>
                    <div>Incharge, EDC</div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-gray-100 font-mono text-gray-700 text-[11px]">
                    ID: CS-EDC-2026
                  </span>
                  <div className="text-right">
                    <div className="font-semibold text-gray-800">Arpit Mahajan</div>
                    <div>President, EDC</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact Section */}
      <footer className="bg-dark-950 text-white py-16 border-t border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left space-y-4">
            <BrandLogo
              variant="dark"
              subtitle="Campus Event & EDC Management Portal"
              showSubtitle={true}
            />
            <div>
              <h2 className="font-display text-xl font-bold mb-1">Let&apos;s Build the Future Together</h2>
              <p className="text-gray-400 text-sm">Ready to take the next step? Reach out to us!</p>
            </div>

            <div className="space-y-1.5 text-sm text-gray-300">
              <p><strong className="text-white">Email:</strong> edcellagc@gmail.com</p>
              <p><strong className="text-white">Location:</strong> EDC Workspace, Amritsar Group of Colleges</p>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <a
              href="https://www.instagram.com/edc.agc?igsh=dmZpN21qdW44eDVk"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="EDC AGC Instagram"
              className="p-3 bg-white/10 rounded-full hover:bg-primary-600 transition-colors text-white group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 group-hover:scale-110 transition-transform"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Arpit Website &amp; App Studio</p>
          </div>
        </div>
      </footer>

      {/* Gallery Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-dark-900 rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <span className="text-sm font-semibold text-white">{lightboxImage.label}</span>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close preview"
              >
                <X size={20} />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.label}
              className="w-full max-h-[80vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
