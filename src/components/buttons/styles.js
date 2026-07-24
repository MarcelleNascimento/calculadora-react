import styled from 'styled-components';

export const ButtonContainer = styled.button `
    padding: 10px;
    border: 1px solid #424242;
    font-size: ${props => props.small ? '21px' : '24px'};
    font-weight: 700;
    flex: 1;

    background-color: ${props => props.equal ? '#0f5852' : props.num ? '#2D2D2D' : '#1E1E1E'};
    color: ${props => props.operation ? '#0f5852' : '#adadad'};

    &:hover {
        background-color: #3A3A3A;
    }

    
`