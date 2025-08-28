
import React from 'react'
import styled from 'styled-components'

const DiceContainer = styled.div`
    margin-top: 60px;
    display: flex;
    align-items: center;
    flex-direction: column;

    p{
        font-size: 20px;
        margin-top: 24px;
    }
    
    img{
        width: 250px;
        height: 250px;
    }

    .dice {
        cursor: pointer;
    }
`;

const RoleDice = ({ currentDice, roleDice }) => {
  return (
    <DiceContainer>
        <div className='dice' onClick={roleDice}>
            <img src={`/images/dice/dice_${currentDice}.png`} alt={`Dice ${currentDice}`} />
        </div>
        <p>Click on the Dice to roll</p>
    </DiceContainer>
  )
}

export default RoleDice