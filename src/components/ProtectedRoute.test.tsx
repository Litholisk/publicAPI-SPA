// @vitest-environment jsdom

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import { AuthProvider } from "../context/AuthProvider";
import { saveSession } from "../services/authService";

describe("ProtectedRoute", () => {

    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
    });

    afterEach(() => {
        cleanup();
    });

    function renderProtectedRoute() {
        return render(
            <MemoryRouter initialEntries={["/kitchen"]}>
                <AuthProvider>
                    <Routes>
                        <Route
                            path="/kitchen"
                            element={
                                <ProtectedRoute>
                                    <h1>My Kitchen</h1>
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/login"
                            element={<h1>Login Page</h1>}
                        />
                    </Routes>
                </AuthProvider>
            </MemoryRouter>
        );
    }

    it("should redirect unauthenticated users to login", () => {
        renderProtectedRoute();

        expect(screen.getByText("Login Page")).toBeDefined();
        expect(screen.queryByText("My Kitchen")).toBeNull();
    });

    it("should allow authenticated users to access protected pages", () => {
        saveSession({
            id: "1",
            fullName: "Test User",
            email: "test@example.com"
        });

        renderProtectedRoute();

        expect(screen.getByText("My Kitchen")).toBeDefined();
        expect(screen.queryByText("Login Page")).toBeNull();
    });
});