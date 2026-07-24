import { Container, Content, Row, Column } from './styles';
import Input from './components/input';
import Button from './components/buttons';
import { useState } from 'react';


const App = () => {
  const [currentNumber, setCurrentNumber] = useState('0'); 
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState('');
  const [displayOperation, setDisplayOperation] = useState('');
  const [newResult, setNewResult] = useState(false);
  const [typingSecondNumber, setTypingSecondNumber] = useState(false);

  const handleOnClear = () => {
    setCurrentNumber('0');
    setFirstNumber('0');
    setOperation('');
    setDisplayOperation('')
  }
  
  const handleOperations = (op) => {
    setFirstNumber(currentNumber);
    setOperation(op);
    setTypingSecondNumber(true);

    setDisplayOperation(`${currentNumber} ${op}`);
  }

  const handleAddNumber = (number) => {

    if(newResult) {
      setCurrentNumber(number);
      setNewResult(false);
      setDisplayOperation(number);
      return;
    }

    if(typingSecondNumber) {
      setCurrentNumber(number);
      setTypingSecondNumber(false);

      setDisplayOperation(`${firstNumber} ${operation} ${number}`);
      return;
    }

    setCurrentNumber(prev => {
      const newNumber = `${prev === '0' ? '' : prev}${number}`;

      updateDisplayOperation(newNumber);

      return newNumber;
    });
  }
  
  const handleSumNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber))
      setCurrentNumber('0')
      setOperation('+')
    } else {
      const sum = formatResult(Number(firstNumber) + Number(currentNumber));
      setCurrentNumber(String(sum))
      setOperation('')
    }
  }

  const handleMinusNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber))
      setCurrentNumber('0')
      setOperation('-')
    } else {
      const minus = formatResult(Number(firstNumber) - Number(currentNumber));
      setCurrentNumber(String(minus))
      setOperation('')
    }
  }

  const handleMultNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber))
      setCurrentNumber('0')
      setOperation('×')
    } else {
      const mult = formatResult((Number(firstNumber) * Number(currentNumber)));
      setCurrentNumber(String(mult))
      setOperation('')
    }
  }

  const handleDiviNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber))
      setCurrentNumber('0')
      setOperation('÷')
    } else {
      const x = formatResult(Number(firstNumber) / Number(currentNumber));
      setCurrentNumber(String(x))
      setOperation('')
    }
  }

  const handlePercentage = () => {
    const percentage = String(Number(currentNumber) / 100);

    setCurrentNumber(percentage);
    updateDisplayOperation(percentage);
}

  const handleEquals = () => {

    setDisplayOperation(`${firstNumber} ${operation} ${currentNumber} =`);

    if(firstNumber !== '0' && operation !== '' && currentNumber !== '0') {
      switch(operation) {
        case '+':
          handleSumNumbers();
          break;
        case '-':
          handleMinusNumbers();
          break;
        case '×':
          handleMultNumbers();
          break;
        case '÷':
          handleDiviNumbers();
          break;
        default: 
          break;
      }
    } else {
      const sum = Number(firstNumber) + Number(currentNumber);
      setCurrentNumber(String(sum));
    }

    setNewResult(true);
  }

  const handleDecimal = () => {
    setCurrentNumber(prev => {
      const newNumber = `${prev}.`;

      updateDisplayOperation(newNumber);

      return newNumber;
    });
  }

  const formatResult = (number) => {
    return Number(number.toFixed(10));
  }

  const handleBackspace = () => {
    setCurrentNumber(prev => {
      const newNumber = prev.length === 1 ? '0' : prev.slice(0, -1);

      updateDisplayOperation(newNumber);

      return newNumber;
    });
  }

  const updateDisplayOperation = (number) => {
    if (operation !== '') {
      setDisplayOperation(`${firstNumber} ${operation} ${number}`);
    } else {
      setDisplayOperation(number);
    }
  }

  return (
    <Container>
      <Content>
        <Input operation={displayOperation} value={currentNumber.replace('.', ',')}/>
        <Row>
          <Button label="C" onClick={handleOnClear}/>
          <Button label="⌫" onClick={handleBackspace} small/>
          <Button label="÷" onClick={() => handleOperations('÷')} operation/>
        </Row>
        <Row>
          <Button label="7" onClick={() => handleAddNumber('7')} num/>
          <Button label="8" onClick={() => handleAddNumber('8')} num/>
          <Button label="9" onClick={() => handleAddNumber('9')} num/>
          <Button label="×" onClick={() => handleOperations('×')} operation/>
        </Row>
        <Row>
          <Button label="4" onClick={() => handleAddNumber('4')} num/>
          <Button label="5" onClick={() => handleAddNumber('5')} num/>
          <Button label="6" onClick={() => handleAddNumber('6')} num/>
          <Button label="-" onClick={() => handleOperations('-')} operation/>
        </Row>
        <Row>
          <Button label="1" onClick={() => handleAddNumber('1')} num/>
          <Button label="2" onClick={() => handleAddNumber('2')} num/>
          <Button label="3" onClick={() => handleAddNumber('3')} num/>
          <Button label="+" onClick={() => handleOperations('+')} operation/>
        </Row>
        <Row>
          <Button label="%" onClick={handlePercentage} operation/>
          <Button label="0" onClick={() => handleAddNumber('0')} num/>
          <Button label="," onClick={handleDecimal}/>
          <Button label="=" onClick={handleEquals} equal/>
        </Row>
      </Content>
    </Container>
  );
}

export default App;
