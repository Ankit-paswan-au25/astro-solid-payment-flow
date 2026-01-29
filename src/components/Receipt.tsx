import { paymentStore } from "../store/paymentStore";

export default function Receipt() {
  return (
    <div class="max-w-md mx-auto mt-10 p-8 bg-white rounded-2xl shadow-xl border border-gray-100 text-center">
      <div class="mb-6">
        <div class="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 class="text-2xl font-bold text-gray-800">Payment Successful</h2>
        <p class="text-gray-500 text-sm mt-1">Thank you for your purchase</p>
      </div>

      <div class="space-y-4 text-left border-t border-b border-gray-100 py-6 mb-6">
        <div class="flex justify-between">
          <span class="text-gray-500 text-sm">Transaction ID</span>
          <span class="text-gray-800 font-mono text-sm uppercase">{paymentStore.transactionId || "N/A"}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-500 text-sm">Customer Name</span>
          <span class="text-gray-800 font-medium">{paymentStore.name || "N/A"}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-500 text-sm">Card Number</span>
          <span class="text-gray-800 font-medium">{paymentStore.cardNumber || "**** **** **** ****"}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-500 text-sm">Expiry Date</span>
          <span class="text-gray-800 font-medium">{paymentStore.expiry || "N/A"}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-500 text-sm">Amount Paid</span>
          <span class="text-gray-800 font-bold text-lg">${paymentStore.amount || "0.00"}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-gray-500 text-sm">Status</span>
          <span class="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase">Success</span>
        </div>
      </div>

      <button 
        onClick={() => window.location.href = '/'}
        class="w-full bg-gray-800 text-white font-semibold py-3 rounded-lg hover:bg-gray-900 transition duration-200"
      >
        Return to Home
      </button>
    </div>
  );
}
