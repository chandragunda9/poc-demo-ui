import { memo } from "react";

const InputControl = memo(({ id, label, error, className, isSelectInput, children, ...props }) => {

    return (
        <div className={`input-control ${className ? className : ''}`}>

            <label htmlFor={id}>{label}</label>

            {!isSelectInput && <input id={id} className={error ? 'input-field-error' : ''} {...props} />}

            {isSelectInput && children}

            {error && <span className="error">{error}</span>}

        </div>
    )
});

export default InputControl;