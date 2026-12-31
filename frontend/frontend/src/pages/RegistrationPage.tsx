import React from 'react'
import RegistrationForm from '../components/auth/RegistrationForm'
import '../pages/RegistrationPage.css'
const RegistrationPage = () => {
   return (
    <main className="auth-page">
      <div className="auth-layout">
        <section className="hero-panel">
          <div className="brand">
            <div className="brand-icon">✦</div>
            <span>OPERATIONS.AI</span>
          </div>

          <div className="hero-content">
            <h1>
              Work smarter.
              <br />
              <span>Think bigger.</span>
            </h1>
            <p>
              Your AI-powered command center for
              intelligent enterprise operations.
            </p>
          </div>
        </section>

        <section className="form-panel">
          <div className="auth-card">
            <h2>Create your account</h2>
            <p className="card-subtitle">
              Get started with your AI Copilot.
            </p>
            <RegistrationForm />
          </div>
        </section>
      </div>
    </main>
  );
}

export default RegistrationPage
