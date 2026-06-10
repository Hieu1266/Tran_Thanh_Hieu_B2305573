"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Đăng nhập thất bại"
        );
      }

      console.log("User:", data.user);

      alert(
        `Xin chào ${data.user.username}`
      );

    } catch (error: any) {
      setError(
        error.message || "Có lỗi xảy ra"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center mt-20">
      <div className="w-[400px] rounded-xl border p-6 shadow">
        <h1 className="mb-6 text-center text-2xl font-bold">
          Đăng nhập
        </h1>

        {error && (
          <div className="mb-4 rounded bg-red-100 p-2 text-red-600">
            {error}
          </div>
        )}

        <div className="mb-4">
          <Label>Username</Label>

          <Input
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            placeholder="Nhập tài khoản..."
          />
        </div>

        <div className="mb-4">
          <Label>Password</Label>

          <Input
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            placeholder="Nhập mật khẩu..."
          />
        </div>

        <Button
          className="w-full"
          onClick={handleLogin}
          disabled={isLoading}
        >
          {isLoading
            ? "Đang đăng nhập..."
            : "Đăng nhập"}
        </Button>
      </div>
    </div>
  );
}