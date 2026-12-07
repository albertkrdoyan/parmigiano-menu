import { useRef, useState } from "react";
import "../../Styles/AdminPanel/adminPanesStyle.css";
import { Dashboard } from "./Dashboard";
import { LogIn } from "./LogIn";
const API_URL = import.meta.env.VITE_API_URL;

export const AdminPanelComp = () => {
  const loginFieldRef = useRef();
  const passwFieldRef = useRef();

  const [loading, setLoading] = useState(false);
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

    setLoading(true);

    try {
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

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setIsLoggedIn(true);
      // console.log(data);
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="adminPage">
      {loading ? (
        <div style={{ background: "red", scale: "2.5" }}>LOADING</div>
      ) : isLoggedIn ? (
        <Dashboard />
      ) : (
        <LogIn
          loginFieldRef={loginFieldRef}
          passwFieldRef={passwFieldRef}
          loginBtnClick={loginBtnClick}
        />
      )}
    </div>
  );
};
