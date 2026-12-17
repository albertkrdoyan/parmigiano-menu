import { useState } from "react";
import { useEffect } from "react";
import { LoadingAnimation } from "../Animation/LoadingAnimation";
import "../../../Styles/AdminPanel/Menu.css";

const API_URL = import.meta.env.VITE_API_URL;

export const MenuPage = () => {
  const [subCats, setSubCats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true)

    const getSubCats = async () => {
      try {
        const response = await fetch(`${API_URL}/api/eng`, {
          method: "GET",
        });

        // const response2 = await fetch(`${API_URL}/api/eng/`, {
        //   method: "GET",
        // });

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (isMounted) {
          setSubCats(data);
        }
      } catch (error) {
        console.error("Failed to fetch users:", error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    getSubCats();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return <LoadingAnimation />;
  }

  return <Board subCats={subCats} />;
};

const Board = ({ subCats }) => {
  return (
    <>
      <div className="submenu-dash">
        {subCats.subMenu.map((item, index) => (
          <button key={item.cat_id ?? index} className="submenu-item">
            {subCats.language === "arm"
              ? item.category_am
              : subCats.language === "eng"
                ? item.category_en
                : item.category_ru}
          </button>
        ))}
      </div>

      <div className="menu-dash">{/* Menu items will appear here */}</div>
    </>
  );
};
