export const FEATURES = [
  {
    icon: "users",
    title: "Patients",
    text: "Registration with contacts, emergency contact, blood group and allergies. Duplicate warnings and safe merging, a full profile with tabs for visits, prescriptions, documents, billing and messages - plus deceased and archive handling with a complete change history.",
  },
  {
    icon: "calendar",
    title: "Appointments",
    text: "Day, week and month calendars filtered by doctor or room. Book by doctor, date, time, type and room, repeat appointments, check-in, complete, cancel or mark no-show - with slot checking, reminders and recalls built in.",
  },
  {
    icon: "notes",
    title: "Medical records",
    text: "SOAP visit notes that lock once signed, vitals, prescriptions, and lab orders with results flagged when out of range. An ICD-10 library plus your own custom codes, so notes stay coded and searchable.",
  },
  {
    icon: "billing",
    title: "Billing",
    text: "A billing queue, printable invoices, desk payments by Cash, UPI, Card or Cheque, online payment links via Razorpay, and a revenue report that shows the clinic where it stands.",
  },
  {
    icon: "shield",
    title: "Staff & permissions",
    text: "Staff accounts with roles and working hours, per-role and per-person permissions with approval records, and clinic settings for your name, address, logo, colours and service switches.",
  },
  {
    icon: "portal",
    title: "Patient portal",
    text: "Patients see their own appointments, bills, prescriptions and lab results - only what you allow them to see. Less phone time at the desk, more clarity for patients.",
  },
] as const;

export const ROLES = [
  { name: "Owner / Management", text: "The full picture - revenue, activity and every clinic, with audit trails to back every decision." },
  { name: "Clinic Admin", text: "Runs the day-to-day: staff, settings, clinic profile and the billing queue." },
  { name: "Doctor", text: "Today's list, signed SOAP notes, prescriptions and lab orders - nothing else in the way." },
  { name: "Nurse", text: "Vitals, check-ins and the waiting list, with clear handover to the doctor." },
  { name: "Front Desk", text: "Registration, booking, check-in and reminders - the desk, organised." },
  { name: "Billing", text: "Invoices, desk payments, payment links and the revenue report." },
  { name: "Lab Technician", text: "Lab orders in, results out - with out-of-range flags the doctor can see at a glance." },
  { name: "Pharmacist", text: "Prescriptions as written, with the patient's allergy and history context attached." },
  { name: "Clinic Manager", text: "Staff rosters, working hours and permissions across the clinic." },
  { name: "Patient", text: "Their own appointments, bills, prescriptions and lab results - nothing more." },
] as const;

export const FAQS = [
  {
    q: "How does Voquare work - do we install anything?",
    a: "No installation. Staff open your clinic's web address in a browser and log in. There is also a desktop app that opens the same website, for clinics that prefer an app on the reception computer.",
  },
  {
    q: "Is our data safe if the internet drops?",
    a: "Voquare shows a clear network/offline banner so staff always know the connection state, and your data is backed up nightly, with backups kept for 14 days.",
  },
  {
    q: "Who can see what in the clinic?",
    a: "Every staff member has a role - Owner, Clinic Admin, Doctor, Nurse, Front Desk, Billing, Lab Technician, Pharmacist or Clinic Manager - with per-role and per-person permissions. Sensitive actions need approval, and those approvals are recorded. An audit log records who did what, and when.",
  },
  {
    q: "How do patients pay?",
    a: "At the desk by Cash, UPI, Card or Cheque, or online through a payment link powered by Razorpay. Invoices can be viewed and printed, and the revenue report keeps the numbers in one place.",
  },
  {
    q: "Can patients see their own records?",
    a: "Yes - the patient portal shows patients their own appointments, bills, prescriptions and lab results, only where you have allowed it.",
  },
  {
    q: "How much does Voquare cost?",
    a: "Simple per-clinic pricing - talk to us. There is no per-order commission and no hidden per-patient fee. Request a demo and we will work out what fits your clinic.",
  },
  {
    q: "When can our clinic start using Voquare?",
    a: "Voquare is in pre-launch. Join the launch list or request a demo and we will bring your clinic on as onboarding opens, starting with small and mid-sized clinics in India.",
  },
] as const;

export const INCLUDED = [
  "Patients, appointments, medical records and billing in one place",
  "Roles and permissions for your whole team, with approval records",
  "Patient portal - appointments, bills, prescriptions, lab results",
  "Desk payments (Cash, UPI, Card, Cheque) and Razorpay payment links",
  "Nightly backups kept for 14 days, and a full audit log",
  "Desktop app that opens the same website",
  "Network / offline banner so staff always know the connection state",
  "Your clinic's name, address, logo and colours across the product",
];
