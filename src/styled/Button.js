import styled from "styled-components";

const PrimaryButton = styled.button`

    padding: 0.7rem 1.5rem;
    border-radius:5px;
    color: white;
    font-size:0.8rem;
    cursor:pointer;
    outline:none;

    background-color: var(--primary-color);
    border:none;
    &:hover{
        background-color: var(--primary-dark-color);
    }

`;

export default PrimaryButton;


export const SecondaryButton = styled.button`

    padding: 0.5rem 1.4rem;
    border-radius:5px;
    color: var(--primary-color);
    font-size:0.8rem;
    cursor:pointer;
    outline:none;
    border: 1.5px solid var(--primary-color);
    background:none;
    outline:none;
    
    &:hover{
        border: 1.5px solid var(--primary-dark-color);
        color: var(--primary-dark-color);
    }

`;



export const TextButton = styled.button`

    font-size:0.9rem;
    color: var(--primary-color);
    cursor:pointer;
    outline:none;
    background:none;
    border:none;

    &:hover{
        color: var(--primary-dark-color); 
    }

`