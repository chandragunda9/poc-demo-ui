import { forwardRef, memo, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

import styles from './Modal.module.css';

const Modal = memo(forwardRef(function ({ children }, ref) {

    const dialogRef = useRef();

    useImperativeHandle(ref, () => {
        return {
            open() {
                dialogRef.current.showModal();
            },
            close() {
                dialogRef.current.close();
            }
        }
    })

    return createPortal((
        <dialog ref={dialogRef} className={styles.modal}>
            <div className={styles.container}>
                {children}
            </div>
        </dialog>
    ), document.getElementById('modal'))
}));

export default Modal;