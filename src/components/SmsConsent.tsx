import { Link } from "../lib/router";

/* SMS consent disclosure, shown next to any form submit button that collects a phone number. */
export default function SmsConsent({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs leading-snug ${className}`}>
      By submitting, you agree to receive texts from us. Msg and data rates may apply. Msg frequency
      varies. Reply HELP for help, STOP to opt out.{" "}
      <Link to="/privacy" className="link">Privacy Policy</Link>
    </p>
  );
}
