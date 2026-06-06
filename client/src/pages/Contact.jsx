import React from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import API from '../api/api';

const Contact = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      await API.post('/contact', data);
      toast.success('Message sent successfully! We will get back to you soon.');
      reset();
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    }
  };

  return (
    <div className="bg-white pb-20">
      <section className="bg-primary py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Contact <span className="text-secondary">Us</span></h1>
          <p className="text-lg text-gray-300">We're here to answer any questions you may have.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-16 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Details */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-primary">Get in <span className="text-secondary">Touch</span></h2>
            <p className="text-gray-600 mb-10 leading-relaxed text-lg">
              Have a question about admissions, academics, or school facilities? Our team is ready to assist you. Feel free to reach out via phone, email, or by visiting our campus.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-primary text-xl shrink-0 border border-gray-100 shadow-sm">
                  📍
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Campus Address</h5>
                  <p className="text-gray-500">123 Education St, Knowledge City, State 45678</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-primary text-xl shrink-0 border border-gray-100 shadow-sm">
                  📞
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Phone & Mobile</h5>
                  <p className="text-gray-500">+1 234 567 890 / +1 987 654 321</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-primary text-xl shrink-0 border border-gray-100 shadow-sm">
                  📧
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Email Address</h5>
                  <p className="text-gray-500">info@eliteschool.edu / admissions@eliteschool.edu</p>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="mt-12 w-full h-80 rounded-2xl overflow-hidden bg-gray-100 border-4 border-white shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
               <iframe 
                title="Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937595!2d2.292292615555415!3d48.85837360862014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9757f62d476!2sEiffel%20Tower!5e0!3m2!1sen!2sus!4v1647514321234!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 rounded-2xl shadow-3xl border border-gray-50">
            <h3 className="text-2xl font-bold mb-6">Send a <span className="text-primary">Message</span></h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                <input 
                  {...register('name', { required: 'Name is required' })}
                  autoComplete="name"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-100 focus:border-primary focus:outline-none transition-all placeholder-gray-300"
                  placeholder="e.g. John Smith"
                />
                {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Email Address</label>
                <input 
                   {...register('email', { 
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                  })}
                  autoComplete="email"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-100 focus:border-primary focus:outline-none transition-all placeholder-gray-300"
                  placeholder="e.g. john@example.com"
                />
                {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Subject</label>
                <input 
                   {...register('subject', { required: 'Subject is required' })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-100 focus:border-primary focus:outline-none transition-all placeholder-gray-300"
                  placeholder="What is your inquiry about?"
                />
                {errors.subject && <p className="text-red-500 text-xs">{errors.subject.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Your Message</label>
                <textarea 
                   {...register('message', { required: 'Message is required' })}
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-100 focus:border-primary focus:outline-none transition-all placeholder-gray-300"
                  placeholder="Write your message here..."
                ></textarea>
                {errors.message && <p className="text-red-500 text-xs">{errors.message.message}</p>}
              </div>
              <button 
                type="submit"
                className="btn-primary w-full py-4 rounded-xl text-lg font-bold shadow-lg hover:shadow-xl active:scale-95 transition-all bg-gradient-to-r from-primary to-[#004b93]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
