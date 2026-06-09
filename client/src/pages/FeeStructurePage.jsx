import React, { useState, useEffect } from 'react';
import API from '../api/api';
import { DollarSign, BookOpen, GraduationCap, FileText } from 'lucide-react';

const FeeStructurePage = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/fees')
      .then(({ data }) => setFees(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-light min-h-screen">
      {/* Page Header */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-secondary uppercase tracking-widest text-sm font-semibold mb-2">Admissions</p>
          <h1 className="text-4xl md:text-5xl font-bold">Fee Structure</h1>
          <p className="text-gray-300 mt-3 text-lg max-w-xl mx-auto">
            Transparent and comprehensive fee details for all classes.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : fees.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200 text-gray-400 italic">
            Fee structure will be updated soon. Please contact the administration for details.
          </div>
        ) : (
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-5 font-bold text-gray-700 whitespace-nowrap">Class / Grade</th>
                      <th className="px-6 py-5 font-bold text-gray-700 whitespace-nowrap">
                        <div className="flex items-center gap-2"><DollarSign size={16} className="text-primary"/> Admission Fee</div>
                        <span className="text-xs text-gray-400 font-normal block mt-1">(One-time)</span>
                      </th>
                      <th className="px-6 py-5 font-bold text-gray-700 whitespace-nowrap">
                        <div className="flex items-center gap-2"><BookOpen size={16} className="text-primary"/> Monthly Fee</div>
                        <span className="text-xs text-gray-400 font-normal block mt-1">(Tuition)</span>
                      </th>
                      <th className="px-6 py-5 font-bold text-gray-700 whitespace-nowrap">
                        <div className="flex items-center gap-2"><FileText size={16} className="text-primary"/> Exam Fee</div>
                        <span className="text-xs text-gray-400 font-normal block mt-1">(Per Term)</span>
                      </th>
                      <th className="px-6 py-5 font-bold text-gray-700 whitespace-nowrap">
                        <div className="flex items-center gap-2"><GraduationCap size={16} className="text-primary"/> Annual Charges</div>
                        <span className="text-xs text-gray-400 font-normal block mt-1">(Activities/Lab/Library)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {fees.map((fee, idx) => (
                      <tr key={fee._id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                        <td className="px-6 py-4 font-bold text-primary">{fee.className}</td>
                        <td className="px-6 py-4 font-semibold">${fee.admissionFee}</td>
                        <td className="px-6 py-4 font-semibold">${fee.monthlyFee}</td>
                        <td className="px-6 py-4">${fee.examFee}</td>
                        <td className="px-6 py-4">${fee.annualCharges}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-6 text-sm text-blue-800 flex items-start gap-4">
               <div className="mt-1">
                 <DollarSign size={20} className="text-primary" />
               </div>
               <div>
                 <h4 className="font-bold mb-2">Important Fee Policies:</h4>
                 <ul className="list-disc pl-5 space-y-1 opacity-80">
                   <li>All fees must be submitted by the 10th of every month.</li>
                   <li>Late fee fines will be applied after the due date.</li>
                   <li>Siblings discount of 10% is available on the monthly tuition fee.</li>
                   <li>Admission fee is non-refundable.</li>
                 </ul>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeeStructurePage;
