import { EMPLOYEE_DATA } from "../util/constants";
import { prepareResponse } from "../util/helper";
import { apiClient } from "./apiClient";
import { BE_EMPLOYEE_URL, BE_LOGIN_URL, BE_POC_URL } from "./urlConfig";

export const processLogin = (username, password) => {
  return apiClient.post(BE_LOGIN_URL, {
    username,
    password,
  });
};

export const processSubmitEmployee = (empRequest) => {
  return apiClient.post(BE_EMPLOYEE_URL, {
    ...empRequest,
  });
};

export const processFetchPocData = () => {
  return apiClient.get(BE_POC_URL);
};

export async function doValidateLogin(username, password) {
  try {
    const promise = new Promise((resolve, reject) => {
      setTimeout(resolve, 3000);
    });

    await promise;

    const response = await processLogin(username, password);
    console.log("Login Response is ", response);

    const customResponse = response.data;
    const payload = customResponse.responseBody.payload;
    console.log("payload is ", payload);

    return prepareResponse(
      customResponse.success,
      payload,
      null,
      customResponse.message
    );
  } catch (error) {
    console.log(error);

    console.log(error.response);

    if (error.response && error.response.data) {
      const responseBody = error.response.data.responseBody;
      return prepareResponse(
        error.response.data.success,
        responseBody.payload,
        responseBody.error.message,
        error.response.data.message
      );
    } else {
      return prepareResponse(
        false,
        null,
        "Some error occurred",
        "Something went wrong. Please try again later!"
      );
    }
  }
}

export async function doSubmitEmployeeData(empRequest) {
  try {
    const promise = new Promise((resolve, reject) => {
      setTimeout(resolve, 3000);
    });

    await promise;

    const response = await processSubmitEmployee(empRequest);
    console.log("Employee Submit Response is ", response);

    const customResponse = response.data;
    const payload = customResponse.responseBody.payload;
    console.log("payload is ", payload);

    sessionStorage.setItem(EMPLOYEE_DATA, JSON.stringify(empRequest));

    return prepareResponse(
      customResponse.success,
      payload,
      null,
      customResponse.message
    );
  } catch (error) {
    console.log(error);

    console.log(error.response);

    if (error.response && error.response.data) {
      const responseBody = error.response.data.responseBody;
      return prepareResponse(
        error.response.data.success,
        responseBody.payload,
        responseBody.error.message,
        error.response.data.message
      );
    } else {
      return prepareResponse(
        false,
        null,
        "Some error occurred",
        "Something went wrong. Please try again later!"
      );
    }
  }
}

export async function doFetchPocData(empRequest) {
  try {
    const promise = new Promise((resolve, reject) => {
      setTimeout(resolve, 3000);
    });

    await promise;

    const response = await processFetchPocData();
    console.log("POC Response ", response);

    const customResponse = response.data;
    const payload = customResponse.responseBody.payload;
    console.log("payload is ", payload);

    return prepareResponse(
      customResponse.success,
      payload,
      null,
      customResponse.message
    );
  } catch (error) {
    console.log(error);

    console.log(error.response);

    if (error.response && error.response.data) {
      const responseBody = error.response.data.responseBody;
      return prepareResponse(
        error.response.data.success,
        responseBody.payload,
        responseBody.error.message,
        error.response.data.message
      );
    } else {
      return prepareResponse(
        false,
        null,
        "Some error occurred",
        "Something went wrong. Please try again later!"
      );
    }
  }
}
