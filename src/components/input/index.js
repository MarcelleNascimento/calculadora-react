import { InputContainer } from './styles';

const Input = ({value, operation}) => {
  return (
    <InputContainer>
      <small>{operation}</small>
      <input disabled value={value}/>
    </InputContainer>
  );
}

export default Input;