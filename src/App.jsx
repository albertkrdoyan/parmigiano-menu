import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router";

import Footer from "./Components/Footer";
import Main from "./Components/Main";
import Header from "./Components/Header";
import { Dashboard } from "./Components/Dashboard/Dashboard";

import { PrivacyPolicy } from "./Components/Dashboard/Pages/PrivacyPolicy";
import {TermsOfService} from "./Components/Dashboard/Pages/TermsOfService";

import "./Styles/App.css";
import Snowfall from "./Components/Snowfall";

const API_URL = import.meta.env.VITE_API_URL;

const App = () => {
  const [language, setLanguage] = useState("arm");
  const [subMenu, setSubMenu] = useState([]);
  const [selectedSMI, setSelectedSMI] = useState(0);
  const [isMenuPage, setIsMenuPage] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isSMSBLoading, setIsSMSBLoading] = useState(true);

  const OnLangChange = (value) => {
    setLanguage(value);
  };

  // visit calc
  useEffect(() => {
    if (!isMenuPage) return;

    const AddIpToDB = async () => {
      try {
        const res = await fetch(`${API_URL}/api/someurl`, {
          method: "POST"
        });
        console.log(res)
      } catch (err) {
        console.error(err);
        // console.log('visit failed')
      }
    };

    AddIpToDB();
  }, []);

  // loads submenu from server
  useEffect(() => {
    if (!isMenuPage) return;
    if (language === "def") return;

    const controller = new AbortController();

    const LoadData = async () => {
      try {
        // console.log("Language changed:", language);
        // console.log(`${API_URL}/api/${language}`);

        const res = await fetch(`${API_URL}/api/${language}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`Error: ${res.status}, ${res.statusText}`);
        }

        const data = await res.json();

        // console.log(data.subMenu)
        setSubMenu(data.subMenu);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        setIsSMSBLoading(false);
      }
    };

    LoadData();

    return () => controller.abort();
  }, [language]);

  // for footer and header to scrool, because position fixed it wont move
  useEffect(() => {
    if (!isMenuPage) return;

    const footer = document.querySelector("footer");
    const header = document.querySelector("header");
    const subMenuScrollbar = document.getElementById("scrollbar-container");

    const handleScroll = () => {
      footer.style.left = `-${window.scrollX}px`;
      header.style.left = `-${window.scrollX}px`;
      subMenuScrollbar.style.left = `-${window.scrollX}px`;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // position fixed scroll
  useEffect(() => {
    if (!isMenuPage) return;

    const calculateHeight = () => {
      const header = document.querySelector("header");
      const scrollbar = document.querySelector(".scrollbar");
      const menuCardArea = document.querySelector(".menu-card-area");

      if (!header || !scrollbar || !menuCardArea) {
        return;
      }

      const headerHeight = header.offsetHeight;
      const scrollbarHeight = scrollbar.offsetHeight;

      menuCardArea.style.marginTop = `${headerHeight + scrollbarHeight * 0.35}px`;

      const viewport = document.documentElement.clientWidth;
    };

    calculateHeight();
  }, []);

  return (
    <>
      <Header
        onLangChange={OnLangChange}
        setIsLoading={setIsLoading}
        setIsSMSBLoading={setIsSMSBLoading}
        // setIsMenuPage={setIsMenuPage}
      />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={[
              <Snowfall key={1} />,
              <Main
                key={2}
                language={language}
                subMenu={subMenu}
                selectedSMI={selectedSMI}
                setSelectedSMI={setSelectedSMI}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
                isSMSBLoading={isSMSBLoading}
                setIsSMSBLoading={setIsSMSBLoading}
                setIsMenuPage={setIsMenuPage}
              />,
            ]}
          />
          <Route
            path="/dashboard"
            element={
              <Dashboard setIsMenuPage={setIsMenuPage} language={language} />
            }
          />
          <Route
            path="/privacy-policy"
            element={<PrivacyPolicy setIsMenuPage={setIsMenuPage} />}
          />
          <Route
            path="/terms-of-service"
            element={<TermsOfService setIsMenuPage={setIsMenuPage} />}
          />
        </Routes>
      </BrowserRouter>
      {isMenuPage ? <Footer language={language} /> : <></>}
    </>
  );
};

export default App;
