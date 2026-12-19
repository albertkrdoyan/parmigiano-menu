import "../../Styles/ItemsStyles.css/Button.css";

export const Button = ({ OnClick, children }) => {
  return (
    <button className="logout-btn" role="button" onClick={OnClick}>
      {children}
    </button>
  );
};
