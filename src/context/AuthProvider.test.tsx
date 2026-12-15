// @vitest-environment jsdom

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { renderHook, act, cleanup } from "@testing-library/react";
import { AuthProvider } from "./AuthProvider";
import { useAuth } from "../hooks/useAuth";
import { register, saveSession, getSession } from "../services/authService";

describe("AuthProvider", () => {

    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
    });

    afterEach(() => {
        cleanup();
    });

    it("should initially have no authenticated user", () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        expect(result.current.user).toBeNull();
        expect(result.current.isAuthenticated).toBe(false);
    });

    it("should authenticate a user after successful login", async () => {
        await register(
            "Test User",
            "test@example.com",
            "Test1234"
        );

        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        await act(async () => {
            await result.current.login(
                "test@example.com",
                "Test1234"
            );
        });

        expect(result.current.isAuthenticated).toBe(true);
        expect(result.current.user?.fullName).toBe("Test User");
        expect(result.current.user?.email).toBe("test@example.com");
    });

    it("should save the session after login", async () => {
        await register(
            "Test User",
            "test@example.com",
            "Test1234"
        );

        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        await act(async () => {
            await result.current.login(
                "test@example.com",
                "Test1234"
            );
        });

        expect(getSession()).toEqual(result.current.user);
        expect(getSession()).not.toBeNull();
    });

    it("should logout an authenticated user", async () => {
        await register(
            "Test User",
            "test@example.com",
            "Test1234"
        );

        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        await act(async () => {
            await result.current.login(
                "test@example.com",
                "Test1234"
            );
        });

        act(() => {
            result.current.logout();
        });

        expect(result.current.user).toBeNull();
        expect(result.current.isAuthenticated).toBe(false);
        expect(getSession()).toBeNull();
    });

    it("should restore an existing user session", async () => {
        const user = await register(
            "Test User",
            "test@example.com",
            "Test1234"
        );

        saveSession(user);

        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        expect(result.current.user).toEqual(user);
        expect(result.current.isAuthenticated).toBe(true);
    });

    it("should remain unauthenticated after failed login", async () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        await act(async () => {
            await expect(
                result.current.login(
                    "unknown@example.com",
                    "WrongPassword"
                )
            ).rejects.toThrow("Invalid email or password.");
        });

        expect(result.current.user).toBeNull();
        expect(result.current.isAuthenticated).toBe(false);
        expect(getSession()).toBeNull();
    });
});