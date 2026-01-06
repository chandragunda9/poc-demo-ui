import React, { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import DialogContent from "./DialogContent";
import {
  getPasswordFieldError,
  getUsernameFieldError,
} from "../util/validation";
import { validateLogin } from "../api/apiService";
import { LOGIN } from "../util/constants";

import styles from "./Login.module.css";
import Modal from "./Modal";
import Loader from "./Loader";
import InputControl from "./InputControl";
import PrimaryButton, { SecondaryButton } from "../styled/Button";
import useInput from "../hooks/useInput";
import { useDispatch } from "react-redux";
import { authActions } from "../store/authSlice";
import { doValidateLogin } from "../api/axiosApiService";

export default function Login() {
  const dialogRef = useRef();
  const [openLoader, setOpenLoader] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const dialogContent = useMemo(
    () => <DialogContent success={false} dialogMessage={dialogMessage} />,
    [dialogMessage]
  );

  const {
    inputValue: usernameValue,
    handleOnChange: handleUsernameChange,
    error: usernameError,
    setError: setUsernameError,
    handleReset: resetUsername,
  } = useInput("", getUsernameFieldError);

  const {
    inputValue: passwordValue,
    handleOnChange: handlePasswordChange,
    error: passwordError,
    setError: setPasswordError,
    handleReset: resetPassword,
  } = useInput("", getPasswordFieldError);

  function doReset() {
    resetUsername();
    resetPassword();
  }

  async function handleOnloginClick() {
    const username = usernameValue.trim();
    const password = passwordValue.trim();

    const usernameError = getUsernameFieldError(username);
    const pwdError = getPasswordFieldError(password);

    setUsernameError(usernameError);
    setPasswordError(pwdError);

    if (usernameError || pwdError) {
      return;
    }

    setOpenLoader(true);
    const customResponse = await doValidateLogin(username, password);
    setOpenLoader(false);

    if (!customResponse.success) {
      setDialogMessage(customResponse.message);
      dialogRef.current.open();
    } else {
      dispatch(authActions.login({ ...customResponse.payload }));
      navigate("/");
    }
  }

  return (
    <div className={styles["login-container"]}>
      <Modal ref={dialogRef}>{dialogContent}</Modal>

      {openLoader && <Loader />}

      <h1 className={styles.title}>Login</h1>

      <InputControl
        label={"Username"}
        id={"username"}
        placeholder={"Username"}
        onChange={handleUsernameChange}
        value={usernameValue}
        error={usernameError}
      />

      <InputControl
        label={"Password"}
        id={"password"}
        placeholder={"Password"}
        type="password"
        onChange={handlePasswordChange}
        value={passwordValue}
        error={passwordError}
      />

      <div className={styles["login-actions"]}>
        <SecondaryButton onClick={doReset}>Reset</SecondaryButton>
        <PrimaryButton onClick={handleOnloginClick}>Login</PrimaryButton>
      </div>
    </div>
  );
}
