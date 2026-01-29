import { createStore } from "solid-js/store";

export interface PaymentData {
  name: string;
  cardNumber: string;
  expiry: string;
  amount: string;
  transactionId: string;
}

const initialData: PaymentData = {
  name: "",
  cardNumber: "",
  expiry: "",
  amount: "",
  transactionId: "",
};

export const [paymentStore, setPaymentStore] = createStore<PaymentData>(initialData);
