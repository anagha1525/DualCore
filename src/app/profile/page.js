"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProfilePage() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    try {
      const savedUser = localStorage.getItem("bookloop-user");

      setUser(
        savedUser ? JSON.parse(savedUser) : null
      );

    } catch {
      setUser(null);
    }

  }, []);

  function logout() {
    localStorage.removeItem("bookloop-user");
    setUser(null);
  }

  return (
    <section className="container section">

      <p className="eyebrow">Account</p>

      <h1 className="page-title">
        Student Profile
      </h1>

      {user ? (

        <div className="profile-card">

          <div className="avatar">
            {(user.name || user.email || "S")[0].toUpperCase()}
          </div>

          <h2>{user.name || "Student"}</h2>

          <p>{user.email}</p>

          <p>
            {user.college || "College not added"}
          </p>

          <button
            className="btn btn-danger"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      ) : (

        <div className="empty-state">
          You are not logged in.

          <p>
            <Link href="/login">Login</Link>
            {" or "}
            <Link href="/register">Register</Link>
          </p>
        </div>

      )}

    </section>
  );
}