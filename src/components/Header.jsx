import React from "react";
import { LOG_OUT } from "../util/constants";

import styles from "./Header.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "../store/authSlice";

export default function Header() {
  const userData = useSelector((state) => state.auth.userData);
  const dispatch = useDispatch();

  function handleLogout() {
    dispatch(authActions.logout());
  }

  return (
    <div className={styles.header}>
      <h1>DemoApp</h1>

      <div
        style={{
          display: "flex",
          gap: "2rem",
          alignItems: "center",
        }}
      >
        <h3>Welcome {userData.username}</h3>

        <FontAwesomeIcon
          onClick={handleLogout}
          style={{
            cursor: "pointer",
          }}
          color="white"
          icon={faRightFromBracket}
        />
      </div>
    </div>
  );
}
