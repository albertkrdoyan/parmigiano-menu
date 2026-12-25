import { useState } from "react";
import "../../../Styles/PageStyles/verificationPage.css";
import { useEffect } from "react";

const Language = {
  title: {
    arm: "Հաստատեք ձեր էլեկտրոնային փոստը",
    rus: "Подтвердите свою электронную почту",
    eng: "Verify your email address",
  },
  pageInfo: {
    arm: "Մենք ուղարկել ենք հաստատման հղում ձեր էլեկտրոնային փոստի հասցեին։ Խնդրում ենք ստուգել ձեր մուտքային նամակները և հաստատել ձեր հաշիվը։",
    rus: "Мы отправили ссылку для подтверждения на вашу электронную почту. Пожалуйста, проверьте входящие сообщения и подтвердите свою учётную запись.",
    eng: "We've sent a verification link to your email address. Please check your inbox and verify your account.",
  },
  Email: {
    arm: "Էլեկտրոնային փոստ",
    rus: "Электронная почта",
    eng: "Email",
  },
  ResendEmail: {
    arm: "Կրկին ուղարկել նամակը",
    rus: "Отправить письмо повторно",
    eng: "Resend verification email",
  },
  SignIn: {
    arm: "Մուտք գործել",
    rus: "Войти",
    eng: "Log In",
  },
  LogOut: {
    arm: "Դուրս գալ",
    rus: "Выйти",
    eng: "Log Out",
  },
};

export const VerificationPage = ({
  language,
  logoutBtnClick,
  resendEmailClick,
  email,
}) => {
  return (
    <div className="verification-container">
      <div className="verification-icon">
        <span>✉</span>
      </div>

      <h2>{Language.title[language]}</h2>

      <p>{Language.pageInfo[language]}</p>

      <div className="verification-email">
        <strong>{Language.Email[language]}:</strong>
        <span>{email}</span>
      </div>

      <button
        type="button"
        className="btn-primary"
        onClick={async (e) => {
          e.preventDefault();
          await resendEmailClick();
        }}
      >
        {Language.ResendEmail[language]}
      </button>

      <button
        type="button"
        className="btn-secondary"
        onClick={() => window.location.reload()}
      >
        {Language.SignIn[language]}
      </button>

      <button type="button" className="btn-text" onClick={logoutBtnClick}>
        {Language.LogOut[language]}
      </button>
    </div>
  );
};
