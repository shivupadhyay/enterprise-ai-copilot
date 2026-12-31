
import LoginForm from "../components/auth/LoginForm";
import "./RegistrationPage.css";

interface LoginPageProps {
  onLogin: (token: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <main className="auth-page">
      <div className="auth-layout">

        {/* Left panel */}
        <section className="hero-panel">
          <div className="brand">
            <div className="brand-icon">✦</div>
            <span>OPERATIONS.AI</span>
          </div>

          <div className="hero-content">
            <h1>
              Welcome back.
              <br />
              <span>Work intelligently.</span>
            </h1>

            <p>
              Access your AI-powered workspace for enterprise
              knowledge, analytics, and intelligent workflows.
            </p>
          </div>
        </section>

        {/* Right panel */}
        <section className="form-panel">
          <div className="auth-card">
            <h2>Sign in to your account</h2>

            <p className="card-subtitle">
              Enter your credentials to continue.
            </p>

            <LoginForm onLogin={onLogin} />
          </div>
        </section>

      </div>
    </main>
  );
}
