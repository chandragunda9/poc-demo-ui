// src/components/Header.test.jsx
import React from 'react'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { vi, afterEach, describe, it, expect } from 'vitest'

// Prepare mutable mocks to be used by the vi.mock factories
let authDispatchMock = vi.fn()
let mockUser = { username: 'Alice' }

// Mock the useAuth hook module (factory closes over authDispatchMock & mockUser)
vi.mock('../context/UserAuthContextProvider', () => {
    return ({
        useAuth: () => ({
            userData: mockUser,
            authDispatch: authDispatchMock,
        }),
    })
})

// Mock the CSS module used by Header
// vi.mock('./Header.module.css', () => ({ header: 'header' }), { virtual: true })

vi.mock('./Header.module.css', () => ({
    default: {
        header: 'header'
    }
}), { virtual: true });

// Mock FontAwesomeIcon to render a simple element that forwards onClick and style
vi.mock('@fortawesome/react-fontawesome', () => {
    // const React = require('react')
    return {
        FontAwesomeIcon: (props) =>
            React.createElement(
                'span',
                {
                    'data-testid': 'fa-icon',
                    onClick: props.onClick,
                    style: props.style,
                },
                'icon'
            ),
    }
})

// Mock icon token import (not strictly necessary but clear)
vi.mock('@fortawesome/free-solid-svg-icons', () => ({ faRightFromBracket: 'faRightFromBracket' }))

// Import after mocks to ensure mocked modules are used
import Header from './Header'
import { LOG_OUT } from '../util/constants'

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
    // reset defaults if tests mutate mockUser/authDispatchMock
    authDispatchMock = vi.fn()
    mockUser = { username: 'Alice' }
})

describe('Header component', () => {
    it('renders title and welcome with username and has header class', () => {
        // Render component
        render(<Header />)

        // Title check
        const title = screen.getByText('DemoApp')
        expect(title).toBeInTheDocument()

        // Welcome and username check
        const welcome = screen.getByText((content, element) => {
            // match the h3 that contains "Welcome" and the username text
            return (
                element.tagName.toLowerCase() === 'h3' &&
                content.includes('Welcome') &&
                content.includes(mockUser.username)
            )
        })
        expect(welcome).toBeTruthy()

        // Root container has mocked CSS class 'header'
        const root = title.closest('.header')
        expect(root).toBeTruthy()
    })

    it('calls authDispatch with LOG_OUT when icon is clicked', () => {
        render(<Header />)

        const icon = screen.getByTestId('fa-icon')
        fireEvent.click(icon)

        expect(authDispatchMock).toHaveBeenCalledTimes(1)
        expect(authDispatchMock).toHaveBeenCalledWith({ type: LOG_OUT })
    })

    it('forwards style prop to icon (cursor: pointer)', () => {
        render(<Header />)

        const icon = screen.getByTestId('fa-icon')
        // style prop is forwarded as an object; the testing library will expose style via style property
        expect(icon).toHaveStyle({ cursor: 'pointer' })
    })
})
