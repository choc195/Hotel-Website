import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function PaymentReturn() {
  const [searchParams] = useSearchParams();
  const isSuccess = !searchParams.get('error');
  const orderId = searchParams.get('order_id') || 'N/A';

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-olive/5 via-cream to-sand/30 relative overflow-hidden p-4 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="absolute inset-0 bg-pattern-leaves opacity-30" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 p-8 md:p-12 w-full max-w-md text-center"
      >
        {isSuccess ? (
          <>
            <div className="w-20 h-20 mx-auto bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 10 }}
                className="text-4xl text-green-600"
              >
                ✓
              </motion.span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-olive dark:text-cream mb-2">Booking Confirmed!</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-2">Your cab booking has been confirmed successfully.</p>
            <p className="text-sm text-gray-400 mb-6">Order ID: {orderId}</p>
            <div className="bg-sand/20 dark:bg-gray-800 rounded-xl p-4 text-left text-sm space-y-1.5 my-6">
              <p><span className="text-gray-400">Status:</span> <span className="text-green-600 font-semibold">Confirmed</span></p>
              <p><span className="text-gray-400">Payment:</span> <span className="font-semibold">Completed</span></p>
            </div>
            <div className="flex flex-col gap-3">
              <Link to="/" className="bg-gold text-white px-8 py-3 rounded-xl font-semibold hover:bg-gold-dark transition-colors">
                Back to Home
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="w-20 h-20 mx-auto bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mb-4">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 10 }}
                className="text-3xl"
              >
                ⚠️
              </motion.span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-gray-800 dark:text-cream mb-2">Payment Pending</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Your payment is being processed. We'll update you shortly.</p>
            <p className="text-sm text-gray-400 mb-6">Order ID: {orderId}</p>
            <Link to="/" className="inline-block bg-olive text-white px-8 py-3 rounded-xl font-semibold hover:bg-olive-dark transition-colors">
              Back to Home
            </Link>
          </>
        )}
      </motion.div>
    </div>
  );
}
