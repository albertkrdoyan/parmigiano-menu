export const LogIn = ({ loginFieldRef, passwFieldRef, loginBtnClick }) => {
  return (
    <form className="login">
      <input
        type="text"
        id="login"
        placeholder="Email"
        autoComplete="email"
        ref={loginFieldRef}
      />
      <input
        type="password"
        id="password"
        placeholder="********"
        autoComplete="current-password"
        ref={passwFieldRef}
      />
      <button onClick={loginBtnClick}>LogIn</button>
    </form>
  );
};
