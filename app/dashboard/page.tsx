/**
 * Dashboard page component for displaying user information.
 * This page retrieves user data from localStorage and provides a logout functionality.
 * It uses Next.js client-side rendering for dynamic behavior.
 */
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Define the User interface to type-check user data
interface User {
  name: string;
  email: string;
  picture: string;
}

/**
 * DashboardPage component displays the logged-in user's profile information.
 * It checks for user data in localStorage and redirects to the login page if not found.
 * Provides a logout button to clear user data and redirect to the login page.
 */
export default function DashboardPage() {
  // State to store user data
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  // Effect to check for user data in localStorage on component mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      // Redirect to login page if no user data is found
      router.push("/");
    }
  }, [router]);

  // Handle logout by clearing localStorage and redirecting to login page
  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  // Render null while user data is being fetched to prevent flash of content
  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          {/* Display user profile picture */}
          <img
            src={user.picture}
            alt="عکس پروفایل"
            width={150}
            height={150}
            className="mx-auto rounded-full"
          />
          <CardTitle className="text-2xl font-bold">
            {user.name} خوش آمدید!
          </CardTitle>
          <CardDescription>{user.email}</CardDescription>
        </CardHeader>
        <CardFooter className="flex justify-center">
          {/* Logout button to clear session and redirect */}
          <Button variant="destructive" onClick={handleLogout}>
            خروج
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}