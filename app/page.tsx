/**
 * Login page component for user authentication.
 * This page handles phone number input, validates it, and fetches mock user data from an API.
 * Uses Next.js client-side rendering for dynamic form handling.
 */
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/**
 * LoginPage component handles user login via phone number.
 * It validates the phone number format, fetches mock user data, and stores it in localStorage.
 * Redirects to the dashboard if the user is already logged in.
 */
export default function LoginPage() {
  // State for form input, error messages, and loading status
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Check if user is already logged in and redirect to dashboard
  useEffect(() => {
    if (localStorage.getItem("user")) {
      router.push("/dashboard");
    }
  }, [router]);

  /**
   * Validates phone number format using a regex pattern.
   * Supports Iranian phone numbers starting with 09, +989, or 00989.
   * @param value - Phone number input
   * @returns Boolean indicating if the phone number is valid
   */
  const validatePhone = (value: string): boolean => {
    const regex = /^(09|\+989|00989)\d{9}$/;
    return regex.test(value);
  };

  /**
   * Handles login process by validating the phone number and fetching mock user data.
   * Stores user data in localStorage and redirects to the dashboard on success.
   */
  const handleLogin = async () => {
    // Validate phone number
    if (!validatePhone(phone)) {
      setError("فرمت شماره موبایل نامعتبر است");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      // Fetch mock user data from randomuser.me API
      const response = await fetch("https://randomuser.me/api/?results=1&nat=us");
      const data = await response.json();
      const user = data.results[0];
      const userData = {
        name: `${user.name.first} ${user.name.last}`,
        email: user.email,
        picture: user.picture.medium,
      };
      // Store user data in localStorage
      localStorage.setItem("user", JSON.stringify(userData));
      // Redirect to dashboard
      router.push("/dashboard");
    } catch (err) {
      setError("دریافت اطلاعات کاربر ناموفق بود. لطفاً دوباره امتحان کنید.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center  bg-gray-100 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">ورود</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone">شماره موبایل</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              dir="ltr"
              className={`w-full placeholder:h-20 placeholder:text-right mt-4 ${error ? "border-red-500" : ""}`}
              placeholder="شماره موبایل خود را وارد کنید"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={error ? "true" : "false"}
              aria-describedby={error ? "phone-error" : undefined}
            />
            {error && (
              <p id="phone-error" className="text-sm text-red-600">
                {error}
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          {/* Submit button with loading state */}
          <Button
            className="w-full"
            onClick={handleLogin}
            disabled={isLoading || !phone}
          >
            {isLoading ? "در حال ورود..." : "ورود"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}