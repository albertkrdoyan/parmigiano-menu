import { useRef, useState } from "react";
import { useEffect } from "react";

import { UserPanel } from "./Pages/UserPanel";
import { LoadingAnimation } from "./Animation/LoadingAnimation";
import { Registration } from "./Pages/RegistrationPage";
import { LogIn } from "./Pages/LogIn";

import "../../Styles/AdminPanel/adminPanesStyle.css";
import { VerificationPage } from "./Pages/VerificationPage";

const API_URL = import.meta.env.VITE_API_URL;

export const Dashboard = ({ setIsMenuPage, language }) => {
  const loginFieldRef = useRef(null);
  const passwFieldRef = useRef();
  const repeatPasswFieldRef = useRef();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isVerified, setIsVerified] = useState(true);
  const [isLoginPage, setIsLoginPage] = useState(true);

  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(true);

  function checkUsername(uname) {
    return {
      minLength: uname.length >= 5,
      maxLength: uname.length <= 32,
      noSpaces: !/\s/.test(uname),
      validCharacters: /^[a-zA-Z0-9_@.]+$/.test(uname),
      startsWithLetter: /^[a-zA-Z]/.test(uname),
    };
  }

  function checkPassword(password, loginmode = true) {
    return {
      minLength: password.length >= 8 && password.length <= 64,
      uppercase: /[A-Z]/.test(password) || loginmode,
      lowercase: /[a-z]/.test(password) || loginmode,
      number: /[0-9]/.test(password) || loginmode,
      special: /[!@#$%^&*(),.?":{}|<>+\-/]/.test(password) || loginmode,
    };
  }

  const loginBtnClick = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const uNameInfo = checkUsername(loginFieldRef.current.value);
      setEmail(loginFieldRef.current.value);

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

      const data = await response.json();

      setIsVerified(data.verified);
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
      setIsVerified(false);
      setIsLoggedIn(false);
    } catch (error) {
      console.error("Logout error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const regiserBtnClick = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const uNameInfo = checkUsername(loginFieldRef.current.value);
      const passwInfo = checkPassword(passwFieldRef.current.value, false);

      for (const [rule, isValid] of Object.entries(uNameInfo)) {
        if (!isValid) {
          alert("INCORRECT USERNAME FORMAT");
          return;
        }
      }

      for (const [rule, isValid] of Object.entries(passwInfo)) {
        if (!isValid) {
          alert("INCORRECT PASSWORD FORMAT");
          return;
        }
      }

      if (passwFieldRef.current.value !== repeatPasswFieldRef.current.value) {
        alert("PASSWORDS DOES NOT MATCH");
        return;
      }

      const response = await fetch(`${API_URL}/api/auth/register`, {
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
        alert("REGISTRATION FAILD...");
        return;
      }

      setEmail(loginFieldRef.current.value);
      setIsVerified(false);
      setIsLoggedIn(true);
      resendEmailClick();
      // console.log()
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resendEmailClick = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/email-send`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        alert("CANNOT RESEND CODE...");
        return;
      }

      // const data = await response.json();
      // console.log(data)

      // if (data.verified) {
      //   // Email already verified.
      // } else if (data.email_sent) {
      //   // Show success message.
      // } else if (data.error === "EMAIL_RATE_LIMIT") {
      //   // Show rate limit message.
      // } else if (data.error === "EMAIL_DELIVERY_FAILED") {
      //   // Show restaurant contact information.
      // } else if (data.error === "UNAUTHENTICATED") {
      //   // Redirect to login.
      // } else {
      //   // Generic error.
      // }
      // const data = await response.json();

      // setIsVerified(data.verified);
      // setIsLoggedIn(true);
    } catch (error) {
      console.error("Code resend error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleLoginReg = (e) => {
    setIsLoginPage(!isLoginPage);
  };

  useEffect(() => {
    setIsMenuPage(false);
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
          // console.log(data);
          setIsLoggedIn(true);
          setIsVerified(data.user.email_verified_at !== null);
          setEmail(data.user.email);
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
        isVerified ? (
          <UserPanel logoutBtnClick={logoutBtnClick} />
        ) : (
          <VerificationPage
            language={language}
            logoutBtnClick={logoutBtnClick}
            resendEmailClick={resendEmailClick}
            email={email}
          />
        )
      ) : isLoginPage ? (
        <LogIn
          loginFieldRef={loginFieldRef}
          passwFieldRef={passwFieldRef}
          loginBtnClick={loginBtnClick}
          toggleLoginReg={toggleLoginReg}
          language={language}
        />
      ) : (
        <Registration
          loginFieldRef={loginFieldRef}
          passwFieldRef={passwFieldRef}
          repeatPasswFieldRef={repeatPasswFieldRef}
          regiserBtnClick={regiserBtnClick}
          language={language}
          toggleLoginReg={toggleLoginReg}
        />
      )}
    </div>
  );
};
