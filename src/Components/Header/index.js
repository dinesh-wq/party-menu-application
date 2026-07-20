import {HeaderContainer, Heading, Paragraph, UserDataContainer, HeaderButtonsContainer, HeaderButton} from "./StyledComponent";
import {useNavigate} from "react-router-dom"
import Cookies from 'js-cookie'

const Header = () => {  
    const navigate = useNavigate()
    const onClickLogout = () => {
        Cookies.remove('jwt_token')
        navigate('/signin')
    }
    const onClickSavedResponsesNavigate = () => {
      navigate('/saved-recipes', {replace: true})
    }

    return (
    <HeaderContainer>
      <UserDataContainer>
        <Heading>Party Menu</Heading>
        <Paragraph>Welcome, Admin User</Paragraph>
      </UserDataContainer>
      <HeaderButtonsContainer>
        <HeaderButton onClick={onClickSavedResponsesNavigate}>Saved Recipes</HeaderButton>
        <HeaderButton onClick={onClickLogout}>Logout</HeaderButton>
      </HeaderButtonsContainer>
    </HeaderContainer>
  );
};

export default Header;