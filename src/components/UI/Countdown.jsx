import { useEffect, useState } from "react";

// Formats a future expiryDate (timestamp in ms) into a human-readable countdown string.
// Example: "5d 4h 30m 12s", or "EXPIRED" once the target time has passed.
export function formatTimeLeft(expiryDate) {
  const now = Date.now();
  const distance = expiryDate - now;

  if (distance <= 0) return "EXPIRED";

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

// Reusable live countdown. Provide an `expiryDate` (timestamp in ms) and it
// renders the remaining time, refreshing every second.
const Countdown = ({ expiryDate }) => {
  const [timeLeft, setTimeLeft] = useState(() =>
    expiryDate ? formatTimeLeft(expiryDate) : "",
  );
  const hasExpiry = Number.isFinite(expiryDate) && expiryDate > 0;

  useEffect(() => {
    if (!hasExpiry) {
      setTimeLeft("");
      return;
    }

    const update = () => setTimeLeft(formatTimeLeft(expiryDate));

    // Compute immediately, then keep ticking every second.
    update();
    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, [hasExpiry, expiryDate]);

  if (!hasExpiry) return null;



  

  return timeLeft;
};

export default Countdown;
