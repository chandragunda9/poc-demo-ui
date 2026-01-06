import React from 'react'

import styles from './OnBoarding.module.css';
import Header from './Header';
import EmployeeForm from './EmployeeForm';

export default function OnBoarding() {
    return (
        <div className={styles['onboarding-container']}>
            <Header />
            <EmployeeForm />
        </div>
    )
}
