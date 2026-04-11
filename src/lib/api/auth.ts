"use client";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: "employer" | "candidate";
  refId: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  user?: AuthUser;
  token?: string;
  message?: string;
}

const MOCK_USERS: Record<string, { password: string; user: AuthUser }> = {
  "employer@example.com": {
    password: "password",
    user: {
      id: "emp-001",
      email: "employer@example.com",
      name: "Arif Hossain",
      role: "employer",
      refId: "EMP-16101121",
    },
  },
  "candidate@example.com": {
    password: "password",
    user: {
      id: "can-001",
      email: "candidate@example.com",
      name: "Jhon Smith Doe",
      role: "candidate",
      refId: "12341341",
    },
  },
};

const SIMULATED_DELAY = 800;

export async function loginAPI(credentials: LoginCredentials): Promise<AuthResponse> {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY));

  const normalizedEmail = credentials.email.toLowerCase().trim();
  const mockUser = MOCK_USERS[normalizedEmail];

  if (!mockUser) {
    return {
      success: false,
      message: "Invalid email or password",
    };
  }

  if (mockUser.password !== credentials.password) {
    return {
      success: false,
      message: "Invalid email or password",
    };
  }

  return {
    success: true,
    user: mockUser.user,
    token: `mock-jwt-token-${Date.now()}`,
    message: "Login successful",
  };
}

export async function logoutAPI(): Promise<{ success: boolean }> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true };
}

export async function validateTokenAPI(token: string): Promise<AuthResponse> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  if (!token || !token.startsWith("mock-jwt-token-")) {
    return {
      success: false,
      message: "Invalid or expired token",
    };
  }

  return {
    success: false,
    message: "Token validation not implemented in demo",
  };
}