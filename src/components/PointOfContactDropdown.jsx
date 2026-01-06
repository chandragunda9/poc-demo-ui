import React, { useState } from 'react'


import styles from './PointOfContactDropdown.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';

export default function PointOfContactDropdown({ pointOfContactValue, dropdownContent,
    handlePointOfContactChange, error }) {

    const [dropdownOpened, setDropdownOpened] = useState(false);

    const toggleDropdown = () => {
        setDropdownOpened((prev) => !prev);
    }

    return (
        <div className={styles['dropdown-container']}>
            <div className={`${styles['dropdown-input-container']} ${error ? 'input-field-error' : ''}`}
                onClick={toggleDropdown}>

                <span style={{
                    width: '90%',
                    wordBreak: 'break-all'
                }}>
                    {pointOfContactValue ? pointOfContactValue : '--Select--'}
                </span>


                <FontAwesomeIcon style={{
                    width: '10%',
                }}
                    color='#838486ff'
                    icon={faChevronDown}
                    className={dropdownOpened ? styles['active'] : styles['inactive']}
                />

            </div>



            {dropdownOpened &&
                <div className={styles['dropdown-menu-container']}>
                    <ul className={styles['dropdown-menu']}>

                        <li className={styles['dropdown-item']}
                            onClick={() => {
                                handlePointOfContactChange({
                                    target: {
                                        value: ''
                                    }
                                });

                                toggleDropdown();
                            }}>

                            --Select--

                        </li>

                        {dropdownContent && dropdownContent.map((user, ind) => (

                            <li
                                className={styles['dropdown-item']}
                                key={user.userId}

                                onClick={() => {
                                    handlePointOfContactChange({
                                        target: {
                                            value: user.name
                                        }
                                    });

                                    toggleDropdown();
                                }}>

                                {user.name}

                            </li>

                        ))}

                    </ul>
                </div>
            }

        </div>
    )
}
