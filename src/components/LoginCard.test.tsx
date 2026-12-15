// @vitest-environment jsdom

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import LoginCard from "./LoginCard";
import { AuthProvider } from "../context/AuthProvider";
import { register, getSession } from "../services/authService";

describe("LoginCard", () => {

    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
    });

    afterEach(() => {
        cleanup();
    });

    function renderLoginCard() {
        return render(
            <MemoryRouter initialEntries={["/login"]}>
                <AuthProvider>
                    <Routes>
                        <Route path="/login" element={<LoginCard />} />
                        <Route path="/" element={<h1>Home Page</h1>} />
                        <Route path="/signup" element={<h1>Signup Page</h1>} />
                    </Routes>
                </AuthProvider>
            </MemoryRouter>
        );
    }

    it("should render the login form", () => {
        renderLoginCard();

        expect(screen.getByLabelText(/email/i)).toBeDefined();
        expect(screen.getByLabelText(/password/i)).toBeDefined();
        expect(
            screen.getByRole("button", { name: /^login$/i })
        ).toBeDefined();
    });

    it("should display an error for invalid credentials", async () => {
        renderLoginCard();

        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: "unknown@example.com" }
        });

        fireEvent.change(screen.getByLabelText(/password/i), {
            target: { value: "WrongPassword" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: /^login$/i })
        );

        expect(
            await screen.findByText("Invalid email or password.")
        ).toBeDefined();
    });

    it("should login successfully and redirect to home", async () => {
        await register(
            "Test User",
            "test@example.com",
            "Test1234"
        );

        renderLoginCard();

        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: "test@example.com" }
        });

        fireEvent.change(screen.getByLabelText(/password/i), {
            target: { value: "Test1234" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: /^login$/i })
        );

        await waitFor(() => {
            expect(screen.getByText("Home Page")).toBeDefined();
        });

        expect(getSession()?.email).toBe("test@example.com");
    });

    it("should navigate to the signup page", () => {
        renderLoginCard();

        fireEvent.click(
            screen.getByRole("link", { name: /sign\s*up/i })
        );

        expect(screen.getByText("Signup Page")).toBeDefined();
    });
});