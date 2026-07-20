import styled from "styled-components";

export const HeaderContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: #000000;
  color: #ffffff;
`

export const Heading = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
`

export const Paragraph = styled.p`
  font-size: 1rem;
`

export const UserDataContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

export const HeaderButtonsContainer = styled.div`
display: flex;
gap: 1rem;
`

export const HeaderButton = styled.button`
  padding: 0.5rem 1rem;
  background-color: #000000;
  color: #ffffff;
  border-color: #ffffff;
  border-radius: 4px;
`