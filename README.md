# Mini Orders Dashboard

A simple and responsive order management dashboard built using Next.js, TypeScript and Tailwind CSS.

## Features

- Displays five sample orders.
- Shows customer name, order amount, status and date.
- Add new orders using an interactive form.
- Form validation for customer name and amount.
- Filter orders by All, New and Cancelled.
- Cancel existing orders.
- Displays order statistics, including total, new and cancelled orders.
- Uses React useState for state management.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## How to Run Locally

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd mini-orders
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open http://localhost:3000 in your browser.

## What Was Difficult

The most challenging part was understanding React state management and the communication between parent and child components.

Managing the orders array when adding or cancelling orders required understanding how to update state without directly modifying the existing array.

Connecting components through props and callback functions was another important learning experience.

## What I Would Improve

- Add database integration to store orders permanently.
- Add search functionality to find orders quickly.
- Add order editing functionality.


