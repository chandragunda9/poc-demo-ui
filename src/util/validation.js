import { REGEX_DATE, REGEX_PASSWORD, REGEX_USERNAME } from "./constants";
import { parseDate } from "./helper";
import { DATE_EMPTY, DATE_ORDER_ERROR, EMP_ID_EMPTY, INVALID_DATE, INVALID_PASSWORD_MSG, INVALID_USERNAME_MSG, NAME_EMPTY, PASSWORD_EMPTY, POINT_OF_CONTACT_EMPTY, USERNAME_EMPTY } from "./validationMessages";



export function getUsernameFieldError(value) {
    if (isEmpty(value)) {
        return USERNAME_EMPTY;
    }
    else if (!REGEX_USERNAME.test(value)) {
        return INVALID_USERNAME_MSG;
    }
    return '';
}


export function getPasswordFieldError(value) {
    if (isEmpty(value)) {
        return PASSWORD_EMPTY;
    }
    else if (!REGEX_PASSWORD.test(value)) {
        return INVALID_PASSWORD_MSG;
    }
    return '';
}

export function getEmpIdFieldError(value) {
    if (isEmpty(value)) {
        return EMP_ID_EMPTY;
    }
    return '';
}


export function getNameFieldError(value) {
    if (isEmpty(value)) {
        return NAME_EMPTY;
    }
    return '';
}


export function getPointOfContactFieldError(value) {
    if (isEmpty(value)) {
        return POINT_OF_CONTACT_EMPTY;
    }
    return '';
}


export function getStartDateFieldError(value) {
    if (isEmpty(value)) {
        return DATE_EMPTY;
    }
    else if (!REGEX_DATE.test(value)) {
        return INVALID_DATE;
    }
    return '';
}


export function getEndDateFieldError(value, startDate) {
    if (isEmpty(value)) {
        return DATE_EMPTY;
    }
    else if (!REGEX_DATE.test(value)) {
        return INVALID_DATE;
    }
    else if (getStartDateFieldError(startDate) == '' &&
        !compareDates(parseDate(startDate), parseDate(value))) {
        return DATE_ORDER_ERROR;
    }
    return '';
}


function isEmpty(value) {
    return value === '';
}

function compareDates(d1, d2) {
    return d1.getTime() <= d2.getTime();
}