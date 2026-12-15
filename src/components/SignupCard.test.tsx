// @vitest-environment jsdom

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import SignupCard from "./SignupCard";
import { AuthProvider } from "../context/AuthProvider";
import { register, login } from "../services/authService";

describe("SignupCard", () => {

    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
    });

    afterEach(() => {
        cleanup();
    });

    function renderSignupCard() {
        return render(
            <MemoryRouter initialEntries={["/signup"]}>
                <AuthProvider>
                    <Routes>
                        <Route path="/signup" element={<SignupCard />} />
                        <Route path="/login" element={<h1>Login Page</h1>} />
                    </Routes>
                </AuthProvider>
            </MemoryRouter>
        );
    }

    function fillSignupForm(
        fullName: string,
        email: string,
        password: string,
        confirmPassword: string
    ) {
        fireEvent.change(screen.getByLabelText(/full name/i), {
            target: { value: fullName }
        });

        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: email }
        });

        fireEvent.change(screen.getByLabelText(/^password$/i), {
            target: { value: password }
        });

        fireEvent.change(screen.getByLabelText(/confirm password/i), {
            target: { value: confirmPassword }
        });
    }

    function submitForm() {
        fireEvent.click(
            screen.getByRole("button", {
                name: /sign\s*up|create account/i
            })
        );
    }

    it("should render the signup form", () => {
        renderSignupCard();

        expect(screen.getByLabelText(/full name/i)).toBeDefined();
        expect(screen.getByLabelText(/email/i)).toBeDefined();
        expect(screen.getByLabelText(/^password$/i)).toBeDefined();
        expect(screen.getByLabelText(/confirm password/i)).toBeDefined();
    });

    it("should reject passwords shorter than eight characters", async () => {
        renderSignupCard();

        fillSignupForm(
            "Test User",
            "test@example.com",
            "1234",
            "1234"
        );

        submitForm();

        expect(
            (await screen.findByRole("alert")).textContent
        ).toMatch(/8/);
    });

    it("should reject mismatched passwords", async () => {
        renderSignupCard();

        fillSignupForm(
            "Test User",
            "test@example.com",
            "Test1234",
            "Different1234"
        );

        submitForm();

        expect(
            (await screen.findByRole("alert")).textContent
        ).toMatch(/match/i);
    });

    it("should reject duplicate email registration", async () => {
        await register(
            "Existing User",
            "test@example.com",
            "Test1234"
        );

        renderSignupCard();

        fillSignupForm(
            "New User",
            "test@example.com",
            "Test1234",
            "Test1234"
        );

        submitForm();

        expect(
            await screen.findByText(
                "An account with this email already exists."
            )
        ).toBeDefined();
    });

    it("should register successfully and redirect to login", async () => {
        renderSignupCard();

        fillSignupForm(
            "Test User",
            "test@example.com",
            "Test1234",
            "Test1234"
        );

        submitForm();

        expect(
            await screen.findByText("Login Page")
        ).toBeDefined();

        const user = await login(
            "test@example.com",
            "Test1234"
        );

        expect(user.fullName).toBe("Test User");
    });

    it("should navigate to the login page", () => {
        renderSignupCard();

        fireEvent.click(
            screen.getByRole("link", { name: /log\s*in/i })
        );

        expect(screen.getByText("Login Page")).toBeDefined();
    });
});
