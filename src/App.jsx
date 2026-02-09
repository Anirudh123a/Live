import { useState } from "react";
import HackathonForm from "./components/HackathonForm";
import RulesBox from "./components/RulesBox";
import ComingSoon from "./components/ComingSoon";
import VisitorCounter from "./components/VisitorCounter"; // ✅ Added
import "./App.css";

export default function App() {
  const [registrationOpen, setRegistrationOpen] = useState(false);

  // ✅ SET YOUR REGISTRATION OPEN DATE & TIME HERE
  const targetDate = "2026-02-10T10:00:00";
  // YYYY-MM-DDTHH:MM:SS

  // ✅ Coming Soon Page Before Unlock
  if (!registrationOpen) {
    return (
      <>
        <ComingSoon
          targetDate={targetDate}
          onComplete={() => setRegistrationOpen(true)}
        />

        {/* ✅ Visitor Counter in ComingSoon page also */}
        <VisitorCounter />
      </>
    );
  }

  // ✅ Registration Page After Unlock
  return (
    <div className="page">
      <header className="header">
        <div className="badge">🚀 Hackathon 2025</div>

        <h1 className="title">Hackathon Registration Portal</h1>
        <p className="subtitle">
          Register your team, follow the rules, and build something legendary ⚡
        </p>
      </header>

      <main className="layout">
        <section className="card formCard">
          <HackathonForm />
        </section>

        <aside className="card rulesCard">
          <RulesBox />
        </aside>
      </main>

      {/* ✅ Visitor Counter fixed in corner */}
      <VisitorCounter />

      <footer className="footer">© 2025 Hackathon | Built with React</footer>
    </div>
  );
}
