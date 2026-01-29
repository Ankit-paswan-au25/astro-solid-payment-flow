import { setPaymentStore } from "../store/paymentStore";

export default function PaymentForm() {
  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    
    const name = formData.get("name") as string;
    const cardNumber = formData.get("cardNumber") as string;
    const expiry = formData.get("expiry") as string;
    const amount = formData.get("amount") as string;
    const transactionId = `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    setPaymentStore({
      name,
      cardNumber: `**** **** **** ${cardNumber.slice(-4)}`,
      expiry,
      amount,
      transactionId,
    });

    window.location.href = "/receipt";
  };

  return (
    <div class="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-100">
      <h2 class="text-2xl font-bold mb-6 text-gray-800">Payment Details</h2>
      <form onSubmit={handleSubmit} class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Name on Card</label>
          <input
            type="text"
            name="name"
            required
            placeholder="John Doe"
            class="input"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
          <input
            type="text"
            name="cardNumber"
            required
            pattern="\d{16}"
            title="Please enter a 16-digit card number"
            placeholder="1234567812345678"
            class="input"
          />
        </div>

        <div class="flex gap-4">
          <div class="flex-1">
            <label class="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
            <input
              type="text"
              name="expiry"
              required
              pattern="(0[1-9]|1[0-2])\/([0-9]{2})"
              placeholder="MM/YY"
              class="input"
            />
          </div>
          <div class="flex-1">
            <label class="block text-sm font-medium text-gray-700 mb-1">CVV</label>
            <input
              type="password"
              name="cvv"
              required
              pattern="\d{3,4}"
              placeholder="123"
              class="input"
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Amount ($)</label>
          <input
            type="number"
            name="amount"
            required
            min="0.01"
            step="0.01"
            placeholder="0.00"
            class="input"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-200 mt-4 shadow-lg shadow-blue-200"
        >
          Pay Now
        </button>
      </form>
    </div>
  );
}
