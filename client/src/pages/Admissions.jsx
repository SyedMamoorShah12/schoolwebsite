import React from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import API from '../api/api';

const Admissions = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      await API.post('/admissions', data);
      toast.success('Admission application submitted successfully!');
      reset();
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
    }
  };

  const steps = [
    { title: 'Inquiry', desc: 'Visit our school or call us to learn about programs.' },
    { title: 'Application', desc: 'Fill out the online admission form below.' },
    { title: 'Evaluation', desc: 'Entrance test and interview for the student.' },
    { title: 'Selection', desc: 'Successful candidates receive an offer letter.' }
  ];

  return (
    <div className="bg-white pb-20">
      <section className="bg-primary py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Online <span className="text-secondary">Admissions</span></h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Start your journey with Elite School today.</p>
        </div>
      </section>

      {/* Admission Process */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center text-primary underline decoration-secondary underline-offset-8">Admission <span className="text-gray-800">Process</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative text-center p-6 bg-light rounded-xl h-full flex flex-col items-center">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mb-4 relative z-10 shadow-lg">
                {idx + 1}
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm">{step.desc}</p>
              {idx < 3 && (
                <div className="hidden md:block absolute top-12 left-2/3 w-full h-0.5 bg-gray-200"></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Admission Form */}
      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
          <div className="bg-primary p-8 text-white">
            <h3 className="text-2xl font-bold">Admission Inquiry Form</h3>
            <p className="text-gray-300 text-sm mt-1">Please fill out all the details correctly.</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Student Full Name</label>
              <input 
                {...register('studentName', { required: 'Student name is required' })}
                type="text" 
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-100 focus:border-primary focus:outline-none transition-colors"
                placeholder="e.g. John Doe"
              />
              {errors.studentName && <p className="text-red-500 text-xs">{errors.studentName.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Parent/Guardian Name</label>
              <input 
                {...register('parentName', { required: 'Parent name is required' })}
                type="text" 
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-100 focus:border-primary focus:outline-none transition-colors"
                placeholder="e.g. Robert Doe"
              />
              {errors.parentName && <p className="text-red-500 text-xs">{errors.parentName.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Email Address</label>
              <input 
                {...register('email', { 
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                })}
                type="email" 
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-100 focus:border-primary focus:outline-none transition-colors"
                placeholder="e.g. parent@example.com"
              />
              {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Contact Number</label>
              <input 
                {...register('contact', { required: 'Contact number is required' })}
                type="tel" 
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-100 focus:border-primary focus:outline-none transition-colors"
                placeholder="e.g. +1 234 567 890"
              />
              {errors.contact && <p className="text-red-500 text-xs">{errors.contact.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Admission Class</label>
              <select 
                {...register('class', { required: 'Please select a class' })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-100 focus:border-primary focus:outline-none transition-colors bg-white appearance-none"
              >
                <option value="">Select Class</option>
                <option value="Grade 1">Grade 1</option>
                <option value="Grade 2">Grade 2</option>
                <option value="Grade 3">Grade 3</option>
                <option value="Grade 4">Grade 4</option>
                <option value="Grade 5">Grade 5</option>
                <option value="Grade 6">Grade 6</option>
                <option value="Grade 7">Grade 7</option>
                <option value="Grade 8">Grade 8</option>
                <option value="Grade 9">Grade 9</option>
                <option value="Grade 10">Grade 10</option>
              </select>
              {errors.class && <p className="text-red-500 text-xs">{errors.class.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Date of Birth</label>
              <input 
                {...register('dob', { required: 'DOB is required' })}
                type="date" 
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-100 focus:border-primary focus:outline-none transition-colors"
              />
              {errors.dob && <p className="text-red-500 text-xs">{errors.dob.message}</p>}
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Address</label>
              <textarea 
                {...register('address', { required: 'Address is required' })}
                rows="3" 
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-100 focus:border-primary focus:outline-none transition-colors"
                placeholder="Enter full residential address"
              ></textarea>
              {errors.address && <p className="text-red-500 text-xs">{errors.address.message}</p>}
            </div>

            <div className="md:col-span-2 mt-4 text-center">
              <button 
                type="submit" 
                className="btn-secondary w-full md:w-auto px-12 py-4 text-lg shadow-xl hover:shadow-2xl active:scale-95 transition-all"
              >
                Submit Application
              </button>
              <p className="text-gray-400 text-xs mt-4 italic">By submitting, you agree to the school's terms and privacy policy.</p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
