import { memo } from "react";
import DatePicker from "react-datepicker";

import 'react-datepicker/dist/react-datepicker.css';
import './CustomDatePicker.css';

const CustomDatePicker = memo(function ({ label, id, error, className, ...props }) {

    return (
        <div className={`input-control ${className}`}>

            <label htmlFor={id}>{label}</label>

            <DatePicker
                portalId="date-picker-portal"
                className={`custom-date-picker ${error ? 'input-field-error' : ''}`}
                dateFormat={'MM/dd/yyyy'}
                placeholderText="mm/dd/yyyy"
                dropdownMode="select"
                showYearDropdown
                showMonthDropdown
                popperClassName="custom-popper"
                popperPlacement="bottom-start"
                {...props}
            />

            <span className="error">{error}</span>

        </div>
    )

})

export default CustomDatePicker;