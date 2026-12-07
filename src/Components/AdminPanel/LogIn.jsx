export const LogIn = ({loginFieldRef, passwFieldRef, loginBtnClick}) => {
  return (
    <div className="login">
      <input
        type="text"
        id="login"
        placeholder="Username"
        ref={loginFieldRef}
      />
      <input
        type="password"
        id="password"
        placeholder="********"
        ref={passwFieldRef}
      />
      <button onClick={loginBtnClick}>LogIn</button>
    </div>
  );
};
