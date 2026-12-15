import { useState } from "react";
import {register} from "../services/authService";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function SignupCard() {

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    async function handleSignup(event: FormEvent<HTMLFormElement>) {

    event.preventDefault();

    if(isLoading){
        return;
    }

    setError("");

    if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
    }

    if (password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
    }

    if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
    }
    try{setIsLoading(true); 
        await register(fullName, email, password); 
        navigate("/login");
    }catch(error){
        setError(error instanceof Error ? error.message : "Registration failed. Please try again.");
    }finally{
        setIsLoading(false);
    }

   // console.log("Signup validation successful");
}
return (
    <div className="auth-card">

        <div className="auth-header">
            <h2>Create Account</h2>
            <p>Join the Chef Cherie community.</p>
        </div>

        <form className="auth-form" onSubmit={handleSignup}>

            <div className="form-group">
                <label htmlFor="fullName">Full Name</label>

                <input
                    type="text"
                    id="fullName"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(event) =>
                        setFullName(event.target.value)
                    }
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="email">Email Address</label>

                <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) =>
                        setEmail(event.target.value)
                    }
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="password">Password</label>

                <input
                    type="password"
                    id="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(event) =>
                        setPassword(event.target.value)
                    }
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="confirmPassword">
                    Confirm Password
                </label>

                <input
                    type="password"
                    id="confirmPassword"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(event) =>
                        setConfirmPassword(event.target.value)
                    }
                    required
                />
            </div>

            {error && (
                <p className="auth-error" role="alert">
                    {error}
                </p>
            )}

            <button type="submit" className="auth-button" disabled={isLoading}>
                {isLoading ? "Creating account..." : "Sign Up"}
            </button>

        </form>

        <p className="auth-footer">
            Already have an account?{" "}
            <Link to="/login">Login</Link>
        </p>

    </div>
);
} 
export default SignupCard;
