import React, { useState } from 'react';
import { X, Smartphone, CreditCard, CheckCircle, Loader2 } from 'lucide-react';
import { Course, PaymentMethod } from '../types';

interface PaymentModalProps {
  course: Course | null;
  onClose: () => void;
  onSuccess: (course: Course) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ course, onClose, onSuccess }) => {
  const [step, setStep] = useState<'method' | 'details' | 'processing' | 'success'>('method');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');

  if (!course) return null;

  const handleMethodSelect = (method: PaymentMethod) => {
    setSelectedMethod(method);
    setStep('details');
  };

  const handlePay = () => {
    setStep('processing');
    // Simulate API Call
    setTimeout(() => {
      setStep('success');
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
        
        {/* Header */}
        <div className="bg-brand-900 p-4 flex justify-between items-center text-white">
          <h3 className="font-bold text-lg">Secure Checkout</h3>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full">
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Order Summary */}
          <div className="mb-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-500">You are purchasing:</p>
            <h4 className="font-bold text-gray-800">{course.title}</h4>
            <div className="flex justify-between items-center mt-2">
              <span className="text-xs bg-brand-100 text-brand-800 px-2 py-1 rounded">Lifetime Access</span>
              <span className="text-xl font-bold text-brand-900">${course.price.toFixed(2)}</span>
            </div>
          </div>

          {/* Step 1: Method Selection */}
          {step === 'method' && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-700 mb-2">Select Payment Method:</p>
              
              <button 
                onClick={() => handleMethodSelect(PaymentMethod.MTN)}
                className="w-full p-4 border rounded-xl flex items-center justify-between hover:border-yellow-400 hover:bg-yellow-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-yellow-400 text-brand-900 font-bold p-2 rounded-lg w-10 h-10 flex items-center justify-center">M</div>
                  <div className="text-left">
                    <div className="font-bold text-gray-800">MTN Mobile Money</div>
                    <div className="text-xs text-gray-500">Pay with MoMo</div>
                  </div>
                </div>
                <Smartphone size={20} className="text-gray-400 group-hover:text-yellow-500" />
              </button>

              <button 
                onClick={() => handleMethodSelect(PaymentMethod.ORANGE)}
                className="w-full p-4 border rounded-xl flex items-center justify-between hover:border-orange-500 hover:bg-orange-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-orange-500 text-white font-bold p-2 rounded-lg w-10 h-10 flex items-center justify-center">O</div>
                  <div className="text-left">
                    <div className="font-bold text-gray-800">Orange Money</div>
                    <div className="text-xs text-gray-500">Pay with Orange</div>
                  </div>
                </div>
                <Smartphone size={20} className="text-gray-400 group-hover:text-orange-500" />
              </button>

              <button 
                onClick={() => handleMethodSelect(PaymentMethod.CARD)}
                className="w-full p-4 border rounded-xl flex items-center justify-between hover:border-brand-500 hover:bg-brand-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-brand-900 text-white p-2 rounded-lg w-10 h-10 flex items-center justify-center">
                    <CreditCard size={20} />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-800">Bank Card</div>
                    <div className="text-xs text-gray-500">Visa / Mastercard</div>
                  </div>
                </div>
              </button>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 'details' && (
            <div>
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                {selectedMethod === PaymentMethod.MTN && <span className="text-yellow-500">MTN MoMo</span>}
                {selectedMethod === PaymentMethod.ORANGE && <span className="text-orange-500">Orange Money</span>}
                {selectedMethod === PaymentMethod.CARD && <span className="text-brand-900">Bank Card</span>}
              </h4>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {selectedMethod === PaymentMethod.CARD ? "Card Number" : "Phone Number"}
                  </label>
                  <input 
                    type={selectedMethod === PaymentMethod.CARD ? "text" : "tel"}
                    placeholder={selectedMethod === PaymentMethod.CARD ? "0000 0000 0000 0000" : "077/088..."}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                  {selectedMethod !== PaymentMethod.CARD && (
                     <p className="text-xs text-gray-500 mt-1">You will receive a prompt on your phone to approve.</p>
                  )}
                </div>

                <div className="flex gap-3 mt-6">
                   <button onClick={() => setStep('method')} className="flex-1 py-3 text-gray-600 font-medium">Back</button>
                   <button 
                    onClick={handlePay}
                    className="flex-1 bg-brand-600 text-white py-3 rounded-lg font-bold hover:bg-brand-700 transition-colors"
                   >
                    Pay Now
                   </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Processing */}
          {step === 'processing' && (
             <div className="text-center py-8">
                <Loader2 size={48} className="animate-spin text-brand-600 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-gray-800 mb-2">Processing Payment...</h4>
                <p className="text-gray-500">Please approve the transaction on your device.</p>
             </div>
          )}

          {/* Step 4: Success */}
          {step === 'success' && (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} />
              </div>
              <h4 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h4>
              <p className="text-gray-500 mb-6">You have successfully enrolled in <b>{course.title}</b>.</p>
              <button 
                onClick={() => onSuccess(course)}
                className="w-full bg-brand-900 text-white py-3 rounded-lg font-bold hover:bg-brand-800"
              >
                Go to My Dashboard
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
