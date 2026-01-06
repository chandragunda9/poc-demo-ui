import { format } from "date-fns";
import { useCallback, useState } from "react"


const useInput = (initialValue, validationFunction) => {
    const [inputValue, setInputValue] = useState(initialValue);

    const [error, setError] = useState('');


    const handleOnChange = useCallback(function (event) {
        const { type, value, checked } = event.target;

        if (type === 'checkbox') {
            setInputValue((prev) => {

                let newValue = [...prev];
                if (checked) {
                    newValue.push(value);
                }
                else {
                    newValue = newValue.filter(val => val != value);
                }

                return newValue;

            })
        }
        else {
            setInputValue(value);
            setError(validationFunction(value.trim()));
        }
    }, []);


    const handleDateChange = useCallback(function (date) {
        const dateString = format(date, 'MM/dd/yyyy');
        setInputValue(dateString);
        setError(validationFunction(dateString.trim()))
    }, [validationFunction]);


    const handleReset = useCallback(function () {
        setInputValue(initialValue);
        setError('');
    })


    return {
        inputValue,
        handleOnChange,
        handleDateChange,
        handleReset,
        error,
        setError
    }

}

export default useInput;