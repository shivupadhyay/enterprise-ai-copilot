import React from 'react';
import {loginUser} from '../../services/authService';
import "./LoginForm.css";

interface LoginFormProps{
    onLogin:(token:string)=>void;
}

const LoginForm = ({onLogin}:LoginFormProps) => {

    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [error, setError] = React.useState<string | null>(null)
    const [loading, setLoading] = React.useState(false)


    async function handleSubmit(event:React.FormEvent<HTMLFormElement>){
        event.preventDefault()
        setLoading(true)
        setError(null)
        try {
            const response = await loginUser({email,password})
            console.log(response)
            console.log(onLogin(response.access_token))
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Login failed')
        } finally {
            setLoading(false)
        }
    }


  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="login-field">
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
      </div>

      <div className="login-field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />
      </div>

      {error && <p className="login-error" role="alert">{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}

export default LoginForm
