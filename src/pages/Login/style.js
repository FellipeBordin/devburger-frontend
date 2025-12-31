import styled from "styled-components";
import { Link as ReactLInk } from "react-router-dom";
import backgroundLogin from "../../assets/backgroundLogin.svg"
import background from "../../assets/background.svg"

export const Container = styled.div`
    display: flex;
    height: 100vh;
    width: 100vw;
    `

export const LeftContainer = styled.div`
background: url(${backgroundLogin});
background-size: cover;
background-position: center;

height: 100%;
width: 100%;
max-width: 50%;

display: flex;
align-items: center;
justify-content: center;

img {
    width: 65%;
}`

export const RightContainer = styled.div`
background: url(${background});
background-color: #1e1e1e;

display: flex;
flex-direction: column;
align-items: center;
justify-content: center;

height: 100%;
width: 100%;
max-width: 50%;

p{
    color: ${(props) => props.theme.white}f;
    font-size: 18px;
    font-weight: 800;

    a {
        text-decoration: underline;
        color: ${(props) => props.theme.white}f;

           &:hover {
        opacity: 0.8;
    }
    }
}

`

export const Title = styled.h2`
font-family: ${(props) => props.theme.roadRageFont};
font-size: 40px;
color: ${(props) => props.theme.white}fff;
text-align: center;
margin-bottom: 40px;

span {
    color: ${(props) => props.theme.purple};
    font-family: ${(props) => props.theme.roadRageFont};

}

`


export const Form = styled.form`
display: flex;
flex-direction: column;
gap: 20px;
padding: 20px;
width: 100%;
max-width:  400px;
`

export const InputContainer = styled.div`
display: flex;
flex-direction: column;
gap: 8px;
width: 100%;

input {
    width: 100%;
    border: none;
    height: 38px;
    border-radius: 5px;
    padding:0 16px ;

}

label {
    font-size: 18px;
    font-weight: 600;
    color: ${(props) => props.theme.white}fff;
}

p {
    font-size: 14px;
    line-height: 80%;
    color: #cf3057;
    font-weight: 600;
    height:10px ;
}
`

export const Link = styled(ReactLInk)`
    text-decoration: none;
    color: ${(props) => props.theme.white}fff;
`




