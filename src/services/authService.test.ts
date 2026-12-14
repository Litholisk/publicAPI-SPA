// @vitest-environment jsdom

import {describe, it, expect, beforeEach} from "vitest";
import {register, login, saveSession, getSession, clearSession} from "./authService";

describe ("Authentication Service", () => {
      beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
    });
    it("should register a new user successfully", async() => {
        const user = await register(
            "Test User",
            "test@example.com",
            "Test1234"
        );

        expect(user.id).toBeDefined();
        expect(user.fullName).toBe("Test User");
        expect(user.email).toBe("test@example.com");
    });

    it("should reject duplicate email registration", async () => {
    await register(
        "Test User",
        "test@example.com",
        "Test1234"
    );

    await expect(
        register(
            "Another User",
            "test@example.com",
            "Another1234"
        )
    ).rejects.toThrow("An account with this email already exists.");

    });

    it("should normalize email addresses during registration", async () => {
    const user = await register(
        "Test User",
        "  TEST@EXAMPLE.COM  ",
        "Test1234"
    );

    expect(user.email).toBe("test@example.com");
    });

    it("should store a hashed password instead of plain text", async () => {
    const password = "Test1234";

    await register(
        "Test User",
        "test@example.com",
        password
    );

    const storedUsers = JSON.parse(
        localStorage.getItem("chef_cherie_users") || "[]"
    );

    expect(storedUsers).toHaveLength(1);
    expect(storedUsers[0].passwordHash).toBeDefined();
    expect(storedUsers[0].passwordHash).not.toBe(password);
    expect(storedUsers[0].passwordHash).toMatch(/^[a-f0-9]{64}$/);
    });

    it("should login successfully with valid credentials", async () => {
    await register(
        "Test User",
        "test@example.com",
        "Test1234"
    );

    const user = await login(
        "test@example.com",
        "Test1234"
    );

    expect(user.id).toBeDefined();
    expect(user.fullName).toBe("Test User");
    expect(user.email).toBe("test@example.com");
    });

    it("should reject login with an incorrect password", async () => {
    await register(
        "Test User",
        "test@example.com",
        "Test1234"
    );

    await expect(
        login("test@example.com", "WrongPassword")
    ).rejects.toThrow("Invalid email or password.");
    });

    it("should reject login with an unregistered email", async () => {
    await expect(
        login("unknown@example.com", "Test1234")
    ).rejects.toThrow("Invalid email or password.");
    });

    it("should save the user session successfully", async () => {
    const user = await register(
        "Test User",
        "test@example.com",
        "Test1234"
    );

    saveSession(user);

    const storedSession = sessionStorage.getItem(
        "chef_cherie_session"
    );

    expect(storedSession).not.toBeNull();
    expect(JSON.parse(storedSession!)).toEqual(user);
    });

    it("should retrieve the saved user session", async () => {
    const user = await register(
        "Test User",
        "test@example.com",
        "Test1234"
    );

    saveSession(user);

    const session = getSession();

    expect(session).toEqual(user);
    });

    it("should clear the user session successfully", async () => {
    const user = await register(
        "Test User",
        "test@example.com",
        "Test1234"
    );

    saveSession(user);

    clearSession();

    expect(getSession()).toBeNull();

    expect(
        sessionStorage.getItem("chef_cherie_session")
    ).toBeNull();
    });

    it("should return null when no session exists", () => {
    expect(getSession()).toBeNull();
    });

    it("should handle invalid session data", () => {
    sessionStorage.setItem(
        "chef_cherie_session",
        "invalid-json"
    );

    expect(getSession()).toBeNull();

    expect(
        sessionStorage.getItem("chef_cherie_session")
    ).toBeNull();
    });

    it("should login with a normalized email address", async () => {
    await register(
        "Test User",
        "test@example.com",
        "Test1234"
    );

    const user = await login(
        "  TEST@EXAMPLE.COM  ",
        "Test1234"
    );

    expect(user.email).toBe("test@example.com");
    });

    it("should reject duplicate emails regardless of case", async () => {
    await register(
        "Test User",
        "test@example.com",
        "Test1234"
    );

    await expect(
        register(
            "Another User",
            "TEST@EXAMPLE.COM",
            "Another1234"
        )
    ).rejects.toThrow("An account with this email already exists.");
    });

    it("should not expose the password hash in returned user data", async () => {
    const registeredUser = await register(
        "Test User",
        "test@example.com",
        "Test1234"
    );

    const loggedInUser = await login(
        "test@example.com",
        "Test1234"
    );

    expect(registeredUser).not.toHaveProperty("passwordHash");
    expect(loggedInUser).not.toHaveProperty("passwordHash");
    });

    


});