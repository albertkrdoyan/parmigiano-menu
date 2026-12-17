import "../../../Styles/PageStyles/LoginAndRegPage.css";

const Language = {
  login: {
    arm: "Մուտք",
    rus: "Логин",
    eng: "LogIn",
  },
  pageInfo: {
    arm: "Մուտքագրեք էլեկտրոնային փոստի հասցեն և գաղտնաբառը՝ հաշիվ մուտք գործելու համար։",
    rus: "Введите адрес электронной почты и пароль, чтобы войти в свою учётную запись.",
    eng: "Enter your email and password to access your account",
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
  RememberMe: {
    arm: "Հիշել ինձ",
    rus: "Запомнить меня",
    eng: "Remember me",
  },
  FPCN: {
    FP: {
      arm: "Մոռացե՞լ եք գաղտնաբառը։",
      rus: "Забыли пароль?",
      eng: "Forgot password?",
    },
    CN: {
      arm: "Փոխել հիմա",
      rus: "Изменить сейчас",
      eng: "Change now",
    },
  },
  SignUp: {
    FP: {
      arm: "Դեռ չունե՞ք հաշիվ։",
      rus: "У вас ещё нет аккаунта?",
      eng: "Don’t have an account?",
    },
    SP: {
      arm: "Գրանցվել",
      rus: "Зарегистрироваться",
      eng: "Sign Up",
    },
  },
};

export const LogIn = ({
  loginFieldRef,
  passwFieldRef,
  loginBtnClick,
  language,
  toggleLoginReg
}) => {
  return (
    <div className="login">
      <p className="header">{Language.pageInfo[language]}</p>
      <form onSubmit={loginBtnClick}>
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
          autoComplete="current-password"
          ref={passwFieldRef}
          required
        />
        <div className="underbox">
          <div className="checkbox">
            <span>{Language.RememberMe[language]}</span>
            <input type="checkbox" />
          </div>
          <div className="fpcn">
            {Language.FPCN.FP[language]}
            <span>{`${Language.FPCN.CN[language]}`}</span>
          </div>
        </div>
        <button type="submit">{Language.login[language]}</button>
      </form>
      <div className="signup">
        {Language.SignUp.FP[language]}
        <span onClick={toggleLoginReg}>{Language.SignUp.SP[language]}</span>
      </div>
    </div>
  );
};
