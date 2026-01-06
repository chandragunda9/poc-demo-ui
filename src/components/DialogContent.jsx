import { faCheckCircle, faCircleExclamation } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { TextButton } from "../styled/Button"


const DialogContent = ({ success, dialogMessage }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
        }}>

            {!success &&
                <div style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'center',
                    height: '2rem'
                }}>

                    <FontAwesomeIcon icon={faCircleExclamation} size="lg" color="firebrick" />

                    <h3 style={{
                        fontSize: '1rem',
                        fontWeight: 'normal'
                    }}>
                        Error
                    </h3>

                </div>
            }


            {success &&
                <div style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'center',
                    height: '2rem'
                }}>

                    <FontAwesomeIcon icon={faCheckCircle} size="lg" color="green" />

                    <h3 style={{
                        fontSize: '1rem',
                        fontWeight: 'normal'
                    }}>
                        Success
                    </h3>

                </div>
            }


            <p>{dialogMessage}</p>

            <form method="dialog" style={{
                display: 'flex',
                flexDirection: 'column',
                marginTop: '1rem'
            }}>

                <TextButton
                    type="submit"
                    style={{
                        alignSelf: 'end'
                    }}
                >
                    Close
                </TextButton>

            </form>

        </div>
    )
}


export default DialogContent;