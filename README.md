# Astro + SolidJS Payment Flow

A clean and minimal payment flow application built with Astro, SolidJS, and Tailwind CSS. This project demonstrates a client-side payment processing simulation with state management and a receipt generation system.

## 🚀 How It Works

This project uses a modern frontend stack to handle a two-step payment process:

1.  **Payment Form (`/`)**: A SolidJS component that collects user information (Name, Card Details, Amount).
2.  **State Management**: Upon submission, the form data is processed (card number is masked for security) and stored in a reactive **SolidJS Store**. This store persists the data during the transition between pages.
3.  **Receipt Page (`/receipt`)**: A separate Astro page that hydrates a SolidJS Receipt component. This component reads the data from the shared store and displays a success message with a generated mock Transaction ID.

## 🛠 Tech Stack

-   **Astro**: For routing and high-performance static site structure.
-   **SolidJS**: For fine-grained reactive components and state management.
-   **Tailwind CSS**: For modern, responsive styling.
-   **TypeScript**: For type-safety and better developer experience.

## ✅ Form Validation

The payment form includes robust client-side validation using HTML5 attributes and pattern matching:

-   **Required Fields**: All fields (Name, Card Number, Expiry, CVV, Amount) are mandatory.
-   **Card Number**: Validated via `pattern="\d{16}"` to ensure exactly 16 digits are entered.
-   **Expiry Date**: Validated via `pattern="(0[1-9]|1[0-2])\/([0-9]{2})"` to match the `MM/YY` format.
-   **CVV**: Validated for 3-4 digits.
-   **Amount**: Enforced minimum value of `0.01` and step increments for decimal currency values.
-   **Data Masking**: For privacy, the full card number is never stored in its original form. It is masked (e.g., `**** **** **** 1234`) before being saved to the state store.

## 📦 Deployment

This project is configured for seamless deployment on **Vercel**. The included `vercel.json` ensures that the Astro build process and output directory are correctly handled by the Vercel platform.

---

Created with gemini 3 flash
