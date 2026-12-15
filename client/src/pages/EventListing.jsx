import { useEffect, useState, useMemo } from 'react';
import api from '../services/api';
import {
  Calendar as CalendarIcon,
  MapPin,
  Users,
  ArrowRight,
  X,
  CreditCard,
  Search,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import EventBanner from '../components/EventBanner';

const FALLBACK_EVENTS = [
  {
    id: 1,
    title: 'AI & Web3 Hackathon 2026',
    description: 'Join the flagship campus hackathon and build solutions that ship.',
    committee_name: 'Entrepreneurship Development Cell',
    event_type: 'Hackathon',
    start_time: new Date(Date.now() + 86400000 * 3).toISOString(),
    venue: 'Main Auditorium',
    capacity: 500,
    registrations_count: 215,
    banner_url: null,
    is_paid: false,
  },
  {
    id: 2,
    title: 'Startup Pitch Deck Workshop',
    description: 'Learn how to craft the perfect investor-ready pitch deck from founders.',
    committee_name: 'Entrepreneurship Development Cell',
    event_type: 'Workshop',
    start_time: new Date(Date.now() + 86400000 * 7).toISOString(),
    venue: 'Seminar Hall B',
    capacity: 100,
    registrations_count: 68,
    banner_url: null,
    is_paid: true,
    fee_amount: 500,
  },
];

const EventListing = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const [feedback, setFeedback] = useState(null);

  // Payment Modal State
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [transactionId, setTransactionId] = useState('');
  const [submittingId, setSubmittingId] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchEvents = async () => {
      try {
        const res = await api.get('/events').catch(() => ({ data: { data: { events: [] } } }));
        let fetchedEvents = res.data?.data?.events || [];

        if (fetchedEvents.length === 0) {
          fetchedEvents = FALLBACK_EVENTS;
        }
        if (active) {
          setEvents(fetchedEvents);
        }
      } catch {
        if (active) {
          setEvents(FALLBACK_EVENTS);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    fetchEvents();
    return () => {
      active = false;
    };
  }, []);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((event) => {
      const matchesPrice =
        priceFilter === 'all' ||
        (priceFilter === 'free' && !event.is_paid) ||
        (priceFilter === 'paid' && Boolean(event.is_paid));

      if (!matchesPrice) return false;
      if (!q) return true;

      return (
        event.title?.toLowerCase().includes(q) ||
        event.description?.toLowerCase().includes(q) ||
        event.venue?.toLowerCase().includes(q) ||
        event.committee_name?.toLowerCase().includes(q)
      );
    });
  }, [events, searchQuery, priceFilter]);

  const handleFreeRegister = async (event) => {
    setFeedback(null);
    setSubmittingId(event.id);
    try {
      await api.post('/registrations', { event_id: event.id });
      setFeedback({ type: 'success', text: `Successfully registered for "${event.title}"!` });
    } catch (error) {
      setFeedback({
        type: 'error',
        text: error.response?.data?.message || 'Failed to register for this event.',
      });
    } finally {
      setSubmittingId(null);
    }
  };

  const handlePaidSubmit = async (e) => {
    e.preventDefault();
    if (!transactionId.trim()) {
      setFeedback({ type: 'error', text: 'Please enter a valid Transaction / Reference ID.' });
      return;
    }
    setSubmittingId(selectedEvent.id);
    try {
      await api.post('/registrations', {
        event_id: selectedEvent.id,
        transaction_id: transactionId.trim(),
      });
      setFeedback({
        type: 'success',
        text: `Payment reference submitted for "${selectedEvent.title}"! Awaiting admin verification.`,
      });
      setSelectedEvent(null);
      setTransactionId('');
    } catch (error) {
      setFeedback({
        type: 'error',
        text: error.response?.data?.message || 'Failed to submit payment.',
      });
    } finally {
      setSubmittingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-bold text-gray-900 tracking-tight">Upcoming Events</h2>
          <p className="text-gray-500 mt-1">
            Discover workshops, hackathons, and founder sessions on CampusSync.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events or venue..."
              className="w-full sm:w-64 pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="inline-flex bg-white border border-gray-200 rounded-xl p-1 gap-1 self-start">
            {[
              { id: 'all', label: 'All' },
              { id: 'free', label: 'Free' },
              { id: 'paid', label: 'Paid' },
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setPriceFilter(chip.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  priceFilter === chip.id
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inline Feedback Banner */}
      {feedback && (
        <div
          className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
            feedback.type === 'success'
              ? 'bg-primary-50 border-primary-200 text-primary-900'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          <div className="flex items-center gap-2.5 text-sm font-medium">
            {feedback.type === 'success' ? (
              <CheckCircle2 size={18} className="text-primary-600 shrink-0" />
            ) : (
              <AlertCircle size={18} className="text-red-600 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-gray-500 hover:text-gray-800 p-1"
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {filteredEvents.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <p className="text-gray-900 font-semibold text-lg">No matching events found</p>
          <p className="text-gray-500 text-sm mt-1">
            Try clearing your search query or switching the filter chip back to All.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredEvents.map((event, index) => {
            const capacity = Number(event.capacity) || 100;
            const registered = Number(event.registrations_count) || 0;
            const fillPct = Math.min(Math.round((registered / capacity) * 100), 100);

            return (
              <div
                key={event.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200/80 group flex flex-col"
              >
                <EventBanner event={event} index={index} heightClass="h-48" />

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">
                    {event.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <CalendarIcon size={15} className="mr-2 text-primary-600 shrink-0" />
                      <span>
                        {new Date(event.start_time).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin size={15} className="mr-2 text-primary-600 shrink-0" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users size={15} className="mr-2 text-primary-600 shrink-0" />
                      <span>
                        {registered} / {capacity} registered
                      </span>
                    </div>
                  </div>

                  {/* Seat capacity bar */}
                  <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden mb-5">
                    <div
                      className="h-full bg-primary-500 rounded-full transition-all"
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>

                  <button
                    type="button"
                    disabled={submittingId === event.id}
                    onClick={() => {
                      if (event.is_paid) {
                        setSelectedEvent(event);
                        setTransactionId('');
                      } else {
                        handleFreeRegister(event);
                      }
                    }}
                    className="w-full py-3 px-4 bg-primary-50 hover:bg-primary-600 text-primary-700 hover:text-white font-semibold rounded-xl transition-colors duration-200 flex items-center justify-center group/btn border border-primary-200/70 hover:border-transparent disabled:opacity-60"
                  >
                    {submittingId === event.id ? 'Processing...' : 'Register Now'}
                    <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Payment Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border border-gray-100">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-dark-900 text-white">
              <div>
                <h3 className="font-display text-xl font-bold">Complete Payment</h3>
                <p className="text-sm text-gray-300 mt-0.5">{selectedEvent.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="text-gray-400 hover:text-white p-1"
                aria-label="Close payment modal"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handlePaidSubmit} className="p-6 space-y-5">
              <div className="bg-primary-50 rounded-xl p-4 flex items-center justify-between border border-primary-200">
                <div className="flex items-center text-primary-900 font-semibold text-sm">
                  <CreditCard className="mr-2 text-primary-600" size={20} />
                  Ticket Price
                </div>
                <div className="text-xl font-extrabold text-primary-700">₹{selectedEvent.fee_amount}</div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Payment Instructions
                </label>
                <div className="bg-gray-50 p-4 rounded-xl text-sm text-gray-700 whitespace-pre-wrap border border-gray-200">
                  {selectedEvent.bank_details || 'No payment details provided by the organizer.'}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Complete the payment using the details above, then submit your Transaction/Reference ID to verify your ticket.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Transaction ID</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., UTR, Ref No, or Txn ID"
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={submittingId === selectedEvent.id}
                className="w-full py-3 px-4 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors shadow-md disabled:opacity-60"
              >
                {submittingId === selectedEvent.id ? 'Submitting...' : 'Submit Payment & Register'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventListing;
