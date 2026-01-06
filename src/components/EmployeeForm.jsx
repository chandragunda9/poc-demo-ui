import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import DialogContent from "./DialogContent";
import useInput from "../hooks/useInput";
import {
  getEmpIdFieldError,
  getEndDateFieldError,
  getNameFieldError,
  getPointOfContactFieldError,
  getStartDateFieldError,
} from "../util/validation";
import PointOfContactDropdown from "./PointOfContactDropdown";
import { fetchPocContent, submitEmployeeData } from "../api/apiService";
import Loader from "./Loader";
import Modal from "./Modal";
import styles from "./EmployeeForm.module.css";
import InputControl from "./InputControl";
import CustomDatePicker from "./CustomDatePicker";
import PrimaryButton from "../styled/Button";
import { doFetchPocData, doSubmitEmployeeData } from "../api/axiosApiService";

export default function EmployeeForm() {
  const dialogRef = useRef();

  const [pageLoading, setPageLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [success, setSucess] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");

  const [dropdownContent, setDropdownContent] = useState("");

  const dialogContent = useMemo(() => (
    <DialogContent success={success} dialogMessage={dialogMessage} />
  ));

  const {
    inputValue: empIdValue,
    handleOnChange: handleEmpIdChange,
    error: empIdError,
    setError: setEmpIdError,
    handleReset: resetEmpId,
  } = useInput("", getEmpIdFieldError);

  const {
    inputValue: nameValue,
    handleOnChange: handleNameChange,
    error: nameError,
    setError: setNameError,
    handleReset: resetName,
  } = useInput("", getNameFieldError);

  const {
    inputValue: startDateValue,
    handleDateChange: handleStartDateChange,
    error: startDateError,
    setError: setStartDateError,
    handleReset: resetStartDate,
  } = useInput("", getStartDateFieldError);

  const {
    inputValue: endDateValue,
    handleDateChange: handleEndDateChange,
    error: endDateError,
    setError: setEndDateError,
    handleReset: resetEndDate,
  } = useInput(
    "",
    useCallback(
      (value) => getEndDateFieldError(value, startDateValue),
      [startDateValue]
    )
  );

  const {
    inputValue: pointOfContactValue,
    handleOnChange: handlePointOfContactChange,
    error: pointOfContactError,
    setError: setPointOfContactError,
    handleReset: resetPointOfContact,
  } = useInput("", getPointOfContactFieldError);

  const {
    inputValue: conceptValue,
    handleOnChange: handleConceptChange,
    handleReset: resetConcept,
  } = useInput(
    [],
    useCallback((value) => "", [])
  );

  const pointOfContactContent = useMemo(
    () => (
      <PointOfContactDropdown
        pointOfContactValue={pointOfContactValue}
        dropdownContent={dropdownContent}
        handlePointOfContactChange={handlePointOfContactChange}
        error={pointOfContactError}
      />
    ),
    [
      dropdownContent,
      handlePointOfContactChange,
      pointOfContactValue,
      pointOfContactError,
    ]
  );

  useEffect(() => {
    async function fetchContent() {
      const customResponse = await doFetchPocData();

      setPageLoading(false);
      setSucess(customResponse.success);

      if (!customResponse.success) {
        setDialogMessage(customResponse.error);
        dialogRef.current.open();
      } else {
        setDropdownContent(customResponse.payload.pocData);
      }
    }

    fetchContent();
  }, []);

  function resetForm() {
    resetEmpId();
    resetName();
    resetStartDate();
    resetEndDate();
    resetPointOfContact();
    resetConcept();
  }

  function doValidate(empid, name, startDate, endDate, pointOfContact) {
    const empIdError = getEmpIdFieldError(empid);
    const nameError = getNameFieldError(name);
    const startDateError = getStartDateFieldError(startDate);
    const endDateError = getEndDateFieldError(endDate, startDate);
    const pocError = getPointOfContactFieldError(pointOfContact);

    setEmpIdError(empIdError);
    setNameError(nameError);
    setStartDateError(startDateError);
    setEndDateError(endDateError);
    setPointOfContactError(pocError);

    if (empIdError || nameError || startDateError || endDateError || pocError) {
      return false;
    }

    return true;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const empId = empIdValue.trim();
    const name = nameValue.trim();
    const startDate = startDateValue.trim();
    const endDate = endDateValue.trim();
    const pointOfContact = pointOfContactValue.trim();
    const concepts = conceptValue;

    const isValid = doValidate(empId, name, startDate, endDate, pointOfContact);

    if (!isValid) {
      return;
    }

    const reqBody = {
      empId,
      name,
      startDate,
      endDate,
      pointOfContact,
      concepts,
    };

    setSubmitting(true);
    const customResponse = await doSubmitEmployeeData(reqBody);
    setSubmitting(false);

    if (customResponse.success) {
      resetForm();
    }

    setSucess(customResponse.success);
    setDialogMessage(
      customResponse.success ? customResponse.message : customResponse.error
    );
    dialogRef.current.open();
  }

  if (pageLoading) {
    return <Loader />;
  }

  return (
    <>
      {submitting && <Loader />}

      <Modal ref={dialogRef}>{dialogContent}</Modal>

      <div className={styles["emp-form-container"]}>
        <h1 className={styles.title}>Employee Details</h1>

        <form onSubmit={handleSubmit} className={styles["emp-form"]}>
          <InputControl
            label={"Emp Id"}
            id={"empId"}
            placeholder={"Emp Id"}
            type="number"
            onChange={handleEmpIdChange}
            value={empIdValue}
            error={empIdError}
          />

          <InputControl
            label={"Name"}
            id={"name"}
            placeholder={"Name"}
            type="text"
            onChange={handleNameChange}
            value={nameValue}
            error={nameError}
          />

          <div className={styles.dates}>
            <CustomDatePicker
              label={"Start Date"}
              id={"startDate"}
              error={startDateError}
              className={styles["date-control"]}
              selected={startDateValue}
              onChange={handleStartDateChange}
            />

            <CustomDatePicker
              label={"End Date"}
              id={"endDate"}
              error={endDateError}
              className={styles["date-control"]}
              selected={endDateValue}
              onChange={handleEndDateChange}
            />
          </div>

          <InputControl
            id="pointOfContact"
            label="POC"
            error={pointOfContactError}
            isSelectInput={true}
          >
            {pointOfContactContent}
          </InputControl>

          <div className={styles["checkbox-group"]}>
            <InputControl
              label={"useEffect"}
              id={"useEffect"}
              type="checkbox"
              onChange={handleConceptChange}
              value={"useEffect"}
              checked={conceptValue.includes("useEffect")}
              className={styles["checkbox-item"]}
            />

            <InputControl
              label={"useState"}
              id={"useState"}
              type="checkbox"
              onChange={handleConceptChange}
              value={"useState"}
              checked={conceptValue.includes("useState")}
              className={styles["checkbox-item"]}
            />

            <InputControl
              label={"useMemo"}
              id={"useMemo"}
              type="checkbox"
              onChange={handleConceptChange}
              value={"useMemo"}
              checked={conceptValue.includes("useMemo")}
              className={styles["checkbox-item"]}
            />

            <InputControl
              label={"useCallback"}
              id={"useCallback"}
              type="checkbox"
              onChange={handleConceptChange}
              value={"useCallback"}
              checked={conceptValue.includes("useCallback")}
              className={styles["checkbox-item"]}
            />
          </div>

          <PrimaryButton
            style={{
              marginTop: "1rem",
            }}
          >
            Submit
          </PrimaryButton>
        </form>
      </div>
    </>
  );
}
