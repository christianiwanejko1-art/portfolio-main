import styled from "styled-components";

const StyledBtn = styled.button`
    all: unset;
    text-decoration: none;
    color: inherit;
    grid-column: 3 / 8;
    padding: 16px;
    width: max-content;
    color: #09090B;
    background-color: #A78BFA;
    cursor: pointer;
    font-weight: 700;
    display: flex;
    align-items: center;
    text-transform: uppercase;
    letter-spacing: 2px;
    margin: 0 auto;
    margin-bottom: 62px;
`

const StyledImg = styled.img`
    margin: 0 auto;
    width: 32px;
    height: auto;
`

function Button({ text }) {
    return (
        <StyledBtn>{text}<StyledImg src="/images/arrow.png" /></StyledBtn>
    )
}

export default Button;