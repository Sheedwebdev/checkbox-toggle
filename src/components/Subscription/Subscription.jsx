import React  from 'react';
import styled from 'styled-components';

  function Subscription() {
    const [isChecked, setIsChecked] = React.useState(false);

    return (
      <>
        <Wrapper>
          <Card>
            <Message>Subscribe to Newsletter</Message>
            <SubForm>
              <Checkbox
                type='checkbox'
                id='opt-in-checkbox'
                checked={isChecked}
                onChange={() => {
                  setIsChecked(!isChecked);
                }}
              />
              <SubStatus htmlFor='opt-in-checkbox'>
                {isChecked ? "Subscribed" : "Not Subscribed"}
              </SubStatus>
            </SubForm>
          </Card>
        </Wrapper>
      </>
    );
  }

  const SubForm = styled.form`
    display: flex;
    gap: 20px;
  `;


  const Checkbox = styled.input`
    /* width: 20px;
    height: 20px; */
    scale: 1.5;
  `;

  const Message = styled.p`
    font-size: 2rem;
    font-weight: 700;
  `;

  const SubStatus = styled.label`
    font-size: 1.5rem;
  `;

  const Wrapper = styled.div`
    display: flex;
    height: 100vh;
    width: 100vw;
    justify-content: center;
    align-items: center;
    background-color: hsl(0deg 0% 40%);
  `;

  const Card = styled.div`
  display: flex;
  height: 500px;
  width: 375px;
  background: hsl(38deg, 100%, 65%);
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 15px;
  padding: 20px;
  /* box-shadow: 5px 5px 15px 0px hsl(0deg 0% 83%), -5px -5px 15px 0px hsl(0deg 0% 83%); */

`;


export default Subscription;