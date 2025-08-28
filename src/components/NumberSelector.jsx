import React, { useEffect } from 'react'
import styled from 'styled-components'

const Box = styled.div`
    height: 72px;
    width: 72px;
    border: 1px solid black;
    display: grid;
    place-items: center;
    font-size: 24px;
    font-weight: 700;
    cursor: pointer;
    background-color: ${(props) => (props.isSelected ? 'black' : 'white')};
    color: ${(props) => (props.isSelected ? 'white' : 'black')};
`;

const NumberSelectorContainer = styled.div`

    display: flex;
    flex-direction: column;
    align-items: end;

    .flex{
        display: flex;
        gap: 24px;
    }
    p{
        font-size: 24px;
        font-weight: 500;
    }
    .error{
        color: red;
    }

`;

const NumberSelector = (
    { setError, error, selectedNumber, setSelectedNumber }
) => {

    const arrNumber = [1, 2, 3, 4, 5, 6];

    const numberSelectorHandler = (value) => {
        setSelectedNumber(value);
        // make error handling optional if parent didn't pass setError
        if (setError) setError("");
    }

    useEffect(() => {
      if (selectedNumber !== undefined) {
        console.log('Selected number changed:', selectedNumber);
      }
    }, [selectedNumber]);

  return (
    <NumberSelectorContainer>
        {error ? <p className='error'>{error}</p> : null}
        <div className='flex'>
            {
                arrNumber.map((value, i) => (
                <Box
                    key={i}
                    isSelected={value === selectedNumber}
                    onClick={() => numberSelectorHandler(value)}
                >
                    {value}
                </Box>
                ))
            }
        </div>
        <p>Select Number</p>
  
    </NumberSelectorContainer>
  )
}

export default NumberSelector