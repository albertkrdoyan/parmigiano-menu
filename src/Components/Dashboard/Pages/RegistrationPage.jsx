import "../../../Styles/PageStyles/LoginAndRegPage.css";

const Language = {
  register: {
    arm: "Գրանցում",
    rus: "Регистрация",
    eng: "Sign Up",
  },
  pageInfo: {
    arm: "Լրացրեք անհրաժեշտ դաշտերը՝ նոր հաշիվ ստեղծելու համար։",
    rus: "Заполните необходимые поля, чтобы создать новую учётную запись.",
    eng: "Fill in the required fields to create a new account.",
  },
  Email: {
    arm: "Էլեկտրոնային փոստ",
    rus: "Электронная почта",
    eng: "Email",
  },
  Password: {
    arm: "Գաղտնաբառ",
    rus: "Пароль",
    eng: "Password",
  },
  ConfirmPassword: {
    arm: "Կրկնել գաղտնաբառը",
    rus: "Подтвердите пароль",
    eng: "Confirm password",
  },
  SignUp: {
    arm: "Գրանցվել",
    rus: "Зарегистрироваться",
    eng: "Sign Up",
  },
  AlreadyHaveAccount: {
    arm: "Արդեն ունե՞ք հաշիվ։",
    rus: "Уже есть аккаунт?",
    eng: "Already have an account?",
  },
  SignIn: {
    arm: "Մուտք գործել",
    rus: "Войти",
    eng: "Log In",
  },
};

export const Registration = ({
  loginFieldRef,
  passwFieldRef,
  repeatPasswFieldRef,
  regiserBtnClick,
  language,
  toggleLoginReg,
}) => {
  return (
    <div className="login">
      <p className="header">{Language.pageInfo[language]}</p>
      <form onSubmit={regiserBtnClick}>
        <label htmlFor="login">{Language.Email[language]}</label>
        <input
          type="text"
          id="login"
          placeholder="Email"
          autoComplete="email"
          ref={loginFieldRef}
          required
        />
        <label htmlFor="password">{Language.Password[language]}</label>
        <input
          type="password"
          id="password"
          placeholder="********"
          autoComplete="new-password"
          ref={passwFieldRef}
          required
        />
        <label htmlFor="rep-password">
          {Language.ConfirmPassword[language]}
        </label>
        <input
          type="password"
          id="rep-password"
          placeholder="********"
          autoComplete="new-password"
          ref={repeatPasswFieldRef}
          required
        />
        <button type="submit">{Language.register[language]}</button>
      </form>
      <div className="signup">
        {Language.AlreadyHaveAccount[language]}
        <span onClick={toggleLoginReg}>{Language.SignIn[language]}</span>
      </div>
    </div>
  );
};
