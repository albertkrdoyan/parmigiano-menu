import { useEffect, useState } from "react";
import { MenuPage } from "./MenuPage";
import { UsersPage } from "./UsersPage";
import { AboutPage } from "./AboutPage";
import { Button } from "../../Items/Button";

const navbarItems = ["MENU", "USERS", "ABOUT"];
const Pages = [<MenuPage/>, <UsersPage/>, <AboutPage/>];

export const UserPanel = ({ logoutBtnClick }) => {
  const [activeNavBarItemIndex, setActiveNavBarItemIndex] = useState(0);
  // useEffect(() => {}, []);

  return (
    <div className="dashboard-panel">
      <div className="navbar">
        <div className="leftside">
          {navbarItems.map((item, index) => {
            return (
              <button
                className={`logout-btn ${activeNavBarItemIndex == index ? "active" : ""}`}
                role="button"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveNavBarItemIndex(index);
                }}
                key={index}
              >
                {item}
              </button>
            );
          })}
        </div>
        <div className="righside">
          <Button OnClick={logoutBtnClick}>Log Out</Button>
        </div>
      </div>
      <div className="workarea">
        {Pages[activeNavBarItemIndex]}
      </div>
    </div>
  );
};