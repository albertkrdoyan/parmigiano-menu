import { useRef, useState } from "react";
import { UserPanel } from "./Pages/UserPanel";
import { LogIn } from "./Pages/LogIn";
import { useEffect } from "react";
import { LoadingAnimation } from "./Animation/LoadingAnimation";
import "../../Styles/AdminPanel/adminPanesStyle.css";

const API_URL = import.meta.env.VITE_API_URL;

export const Dashboard = ({ setIsMenuPage, language }) => {
  const loginFieldRef = useRef();
  const passwFieldRef = useRef();

  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function checkUsername(uname) {
    return {
      minLength: uname.length >= 5,
      maxLength: uname.length <= 32,
      noSpaces: !/\s/.test(uname),
      validCharacters: /^[a-zA-Z0-9_@.]+$/.test(uname),
      startsWithLetter: /^[a-zA-Z]/.test(uname),
    };
  }

  function checkPassword(password) {
    return {
      minLength: password.length >= 8 && password.length <= 64,
      // uppercase: /[A-Z]/.test(password),
      // lowercase: /[a-z]/.test(password),
      // number: /[0-9]/.test(password),
      // special: /[!@#$%^&*(),.?":{}|<>+\-/]/.test(password),
    };
  }

  const loginBtnClick = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const uNameInfo = checkUsername(loginFieldRef.current.value);

      for (const [rule, isValid] of Object.entries(uNameInfo)) {
        if (!isValid) {
          alert("INCORRECT USERNAME FORMAT");
          return;
        }
      }

      const passwInfo = checkPassword(passwFieldRef.current.value);

      for (const [rule, isValid] of Object.entries(passwInfo)) {
        if (!isValid) {
          alert("INCORRECT PASSWORD FORMAT");
          return;
        }
      }

      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: loginFieldRef.current.value,
          password: passwFieldRef.current.value,
        }),
      });

      if (!response.ok) {
        alert("INCORRECT USERNAME OR PASSWORD...");
        return;
      }

      setIsLoggedIn(true);
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const logoutBtnClick = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        alert("LOGOUT ISSUE");
        return;
      }

      setIsLoggedIn(false);
    } catch (error) {
      console.error("Logout error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setIsMenuPage(false);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const checkAuth = async () => {
      try {
        const res = await fetch(`${API_URL}/api/authme`, {
          method: "POST",
          credentials: "include",
        });

        if (res.status === 401) {
          return;
        }

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();

        if (isMounted && data.authenticated === true) {
          setIsLoggedIn(true);
          // setIsAdmin(data.user.access_type === "type_admin");
        }
      } catch (error) {
        console.log("Authentication check failed:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="dashboard">
      {loading ? (
        <LoadingAnimation />
      ) : isLoggedIn ? (
        <UserPanel logoutBtnClick={logoutBtnClick}/>
      ) : (
        <LogIn
          loginFieldRef={loginFieldRef}
          passwFieldRef={passwFieldRef}
          loginBtnClick={loginBtnClick}
          language={language}
        />
      )}
    </div>
  );
};
