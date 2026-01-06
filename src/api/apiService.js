import { EMPLOYEE_DATA } from "../util/constants";
import { prepareResponse } from "../util/helper";
import { EMPLOYEE_URL, LOGIN_URL, POC_URL } from "./urlConfig";


export async function validateLogin(username, password) {
    try {
        const promise = new Promise((resolve, reject) => {
            setTimeout(resolve, 2000);
        })

        await promise;

        const response = await fetch(LOGIN_URL);
        console.log('Login res', response);


        if (!response.ok) {
            return prepareResponse(false, {}, 'Something went wrong. Please try again later.', null);
        }


        const resData = await response.json();
        console.log('Login Res JSON', resData);

        const userData = Array.from(resData.users).find(user =>
            user.name === username &&
            user.password === password
        );

        if (userData) {
            console.log(userData);
            return prepareResponse(true, { username: userData.name }, null, null);
        }

        return prepareResponse(false, {}, 'Incorrect email or password.', null);
    }
    catch (error) {
        console.log(error);

        return prepareResponse(false, {}, 'Something went wrong. Please try again later.', null);
    }
}



export async function fetchPocContent() {
    try {
        const promise = new Promise((resolve, reject) => {
            setTimeout(resolve, 2000);
        })

        await promise;

        const response = await fetch(POC_URL);
        console.log('POC res', response);


        if (!response.ok) {
            return prepareResponse(false, {}, 'Something went wrong. Please try again later.', null);
        }


        const resData = await response.json();
        console.log('POC Res JSON', resData);

        return prepareResponse(true, resData, null, null);
    }
    catch (error) {
        console.log(error);

        return prepareResponse(false, {}, 'Something went wrong. Please try again later.', null);
    }
}



export async function submitEmployeeData(empData) {
    try {
        const promise = new Promise((resolve, reject) => {
            setTimeout(resolve, 2000);
        })

        await promise;

        const response = await fetch(EMPLOYEE_URL, {
            body: JSON.stringify(empData),
            headers: {
                'Content-Type': 'application/json'
            },
            method: 'POST'
        });
        console.log('Submit API res is', response);


        if (!response.ok) {
            return prepareResponse(false, {}, 'Something went wrong. Please try again later.', null);
        }


        sessionStorage.setItem(EMPLOYEE_DATA, JSON.stringify(empData));

        return prepareResponse(true, {}, null, 'Submitted data successfully!');
    }
    catch (error) {
        console.log(error);

        return prepareResponse(false, {}, 'Something went wrong. Please try again later.', null);
    }
}