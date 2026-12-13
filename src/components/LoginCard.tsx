import {Link, useNavigate} from 'react-router-dom';
import '../styles/Auth.css';
import {useState} from 'react'
import type {FormEvent} from 'react'
import {useAuth} from "../hooks/useAuth";

function LoginCard(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate(); //redirects the user after login
    const {login} = useAuth();

    async function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault(); // prevents the browser from refreshing
        
        if(isLoading){
            return;
        }

        setError("");

        try{
            setIsLoading(true);
            await login(email, password);
            navigate("/");
        } catch (error){
            setError(error instanceof Error ? error.message : "Login Failed. Please try again.");
        } finally {
            setIsLoading(false); //reset the loading state regardless of the result.
        }


        console.log("Email:", email);
        console.log("Login form submitted");
}
    return(
    <>
    <div className="auth-card">

        <div className="auth-header">
            <h2>Welcome Back!</h2>
            <p>Sign in to your Chef Cherie account.</p>
        </div>
        
        <form className="auth-form" onSubmit={handleLogin}>
            <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" 
                        id="email" 
                        placeholder="Enter your email" 
                        value={email} 
                        onChange={(event) => setEmail(event.target.value)}
                        required />
            </div>
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input type="password" 
                        id="password" 
                        placeholder="Enter your password" 
                        value={password}
                        onChange={(event)=> setPassword(event.target.value)}
                        required />  
            </div>
            {error && (
                <p className="auth-error" role="alert"> {error}</p>
            )}
            <button type="submit" className="auth-button" disabled={isLoading}>{isLoading ? "Logging in..." : "Login"}</button>
        </form>
        <p className="auth-footer">Don't have an account?{" "}
            <Link to="/signup">Sign up</Link>
        </p>
    </div>
    </>
    )
}
export default LoginCard;