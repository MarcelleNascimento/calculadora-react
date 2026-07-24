import styled from 'styled-components';

export const InputContainer = styled.div `
    height: 75px;
    background-color: #2D2D2D;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 24px;
    font-family: 'Roboto';

    small {
        font-size: 16px;
        display: block;
        text-align: right;
        color: #aaa;
        min-width: 60px;
        padding: 10px;
    }

    input {
        // width: 100%;
        height: 75px;
        background-color: #2D2D2D;
        border: 0;
        font-size: 24px;
        font-family: 'Roboto';
        padding: 0 10px;
        text-align: right;
        color: #adadad;
    }
`