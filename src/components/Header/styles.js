import styled from "styled-components";
import { Link } from "react-router-dom";

export const Container = styled.div`
background-color: ${(props) => props.theme.mainBlack};
width: 100%;
height: 72px;
padding: 0 56px;
 
`;

export const Content = styled.div`
display: flex;
align-items: center;
justify-content:  space-between;

width: 100%;
max-width: 1280px;
margin: 0 auto;

`


export const Navigation = styled.nav`
display: flex;
align-items: center;
justify-content: center;
height: 72px;

div {
 
    display:flex;
    justify-content: center;
    align-items: center;
    gap: 20px;

    hr {
    height: 24px;
    border: 1px solid ${(props) => props.theme.darkGray};
}

}

 
`;

export const HeaderLink = styled(Link)`
color: ${(props) => props.$isActive ?
        (props) => props.theme.purple
        : props.theme.white};
padding-bottom: ${props => (props.$isActive ? `1px solid ${(props) => props.theme.purple}` : 'none')};
border-bottom: 1px solid ${(props) => props.theme.purple};
font-size: 14px;
text-decoration: none;
transition: color 200ms;

                              
 &:hover {
    color:${(props) => props.theme.purple};
 }
`;

export const Options = styled.div`

display: flex;
justify-content: center;
align-items: center;
gap: 48px;

`;

export const Profile = styled.div`
display: flex;
align-items: center;
gap: 12px;
font-size: 14px;

p {
    color: white;
    line-height: 90%;
    font-weight: 300;

    apan {
        font-weight: 700;
        color:${(props) => props.theme.purple} ;
    }
}
 
`;

export const LinkContainer = styled.div`
display: flex;
align-items: center;
gap: 14px;
 
`;
export const Logout = styled.button`
color: red;
text-decoration: none;
font-weight: 700;
background-color: transparent;border: none
`;

