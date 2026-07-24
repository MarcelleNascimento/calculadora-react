import { ButtonContainer } from './styles'

const Button = ({label, onClick, small, num, operation, equal}) => {
  return (
    <ButtonContainer small={small} num={num} operation={operation} equal={equal} onClick={onClick}>
      {label}
    </ButtonContainer>
  );
}

export default Button;