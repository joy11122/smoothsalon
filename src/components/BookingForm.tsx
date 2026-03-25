import { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, MessageSquare, Scissors, Users, Check } from 'lucide-react';
import { services } from '@/data/services';
import { teamMembers } from '@/data/team';

interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  stylist: string;
  date: string;
  time: string;
  notes: string;
}

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM'
];

export default function BookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    stylist: '',
    date: '',
    time: '',
    notes: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Save to localStorage
    const bookings = JSON.parse(localStorage.getItem('smoothsalon_bookings') || '[]');
    bookings.push({
      ...formData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    });
    localStorage.setItem('smoothsalon_bookings', JSON.stringify(bookings));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      service: '',
      stylist: '',
      date: '',
      time: '',
      notes: ''
    });
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="bg-secondary/30 p-8 md:p-12 text-center">
        <div className="w-16 h-16 bg-primary/20 flex items-center justify-center mx-auto mb-6">
          <Check className="w-8 h-8 text-primary" />
        </div>
        <h3 className="heading-md mb-4">Booking Confirmed!</h3>
        <p className="body-text mb-8 max-w-md mx-auto">
          Thank you, {formData.fullName}. Your appointment has been scheduled for {formData.date} at {formData.time}. 
          We've sent a confirmation to {formData.email}.
        </p>
        <button onClick={handleReset} className="btn-primary">
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-secondary/30 p-6 md:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="space-y-2">
          <label className="micro-label">Full Name *</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Your full name"
              className="w-full pl-12 pr-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label className="micro-label">Phone Number *</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Your phone number"
              className="w-full pl-12 pr-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label className="micro-label">Email Address *</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Your email address"
              className="w-full pl-12 pr-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Service */}
        <div className="space-y-2">
          <label className="micro-label">Select Service *</label>
          <div className="relative">
            <Scissors className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors appearance-none"
            >
              <option value="">Choose a service</option>
              {services.map(service => (
                <option key={service.id} value={service.id}>
                  {service.title} - {service.price}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stylist */}
        <div className="space-y-2">
          <label className="micro-label">Preferred Stylist</label>
          <div className="relative">
            <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <select
              name="stylist"
              value={formData.stylist}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors appearance-none"
            >
              <option value="">No preference</option>
              {teamMembers.map(stylist => (
                <option key={stylist.id} value={stylist.id}>
                  {stylist.name} - {stylist.role}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date */}
        <div className="space-y-2">
          <label className="micro-label">Preferred Date *</label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              min={new Date().toISOString().split('T')[0]}
              className="w-full pl-12 pr-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Time */}
        <div className="space-y-2 md:col-span-2">
          <label className="micro-label">Preferred Time *</label>
          <div className="relative">
            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors appearance-none"
            >
              <option value="">Select a time</option>
              {timeSlots.map(time => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-2 md:col-span-2">
          <label className="micro-label">Additional Notes</label>
          <div className="relative">
            <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              placeholder="Any special requests or allergies we should know about?"
              className="w-full pl-12 pr-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors resize-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-8">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Booking...' : 'Book Appointment'}
        </button>
      </div>
    </form>
  );
}
