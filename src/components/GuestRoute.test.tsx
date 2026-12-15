// @vitest-environment jsdom

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import GuestRoute from "./GuestRoute";
import { AuthProvider } from "../context/AuthProvider";
import { saveSession } from "../services/authService";

describe("GuestRoute", () => {

    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
    });

    afterEach(() => {
        cleanup();
    });

    function renderGuestRoute(path: string) {
        return render(
            <MemoryRouter initialEntries={[path]}>
                <AuthProvider>
                    <Routes>
                        <Route
                            path="/"
                            element={<h1>Home Page</h1>}
                        />

                        <Route
                            path="/login"
                            element={
                                <GuestRoute>
                                    <h1>Login Page</h1>
                                </GuestRoute>
                            }
                        />

                        <Route
                            path="/signup"
                            element={
                                <GuestRoute>
                                    <h1>Signup Page</h1>
                                </GuestRoute>
                            }
                        />
                    </Routes>
                </AuthProvider>
            </MemoryRouter>
        );
    }

    it("should allow unauthenticated users to access login", () => {
        renderGuestRoute("/login");

        expect(screen.getByText("Login Page")).toBeDefined();
    });

    it("should allow unauthenticated users to access signup", () => {
        renderGuestRoute("/signup");

        expect(screen.getByText("Signup Page")).toBeDefined();
    });

    it("should redirect authenticated users from login to home", () => {
        saveSession({
            id: "1",
            fullName: "Test User",
            email: "test@example.com"
        });

        renderGuestRoute("/login");

        expect(screen.getByText("Home Page")).toBeDefined();
        expect(screen.queryByText("Login Page")).toBeNull();
    });

    it("should redirect authenticated users from signup to home", () => {
        saveSession({
            id: "1",
            fullName: "Test User",
            email: "test@example.com"
        });

        renderGuestRoute("/signup");

        expect(screen.getByText("Home Page")).toBeDefined();
        expect(screen.queryByText("Signup Page")).toBeNull();
    });
});