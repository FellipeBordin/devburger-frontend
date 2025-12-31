import ReactSelect from "react-select"; 
import styled from "styled-components";
import { Button } from "../../../components";


export const Container = styled.div`
display: flex;
justify-content: center;
align-items: center;
min-height: 100vh;
`;

export const Form = styled.form`
border-radius: 20px;
background-color: ${(props) => props.theme.black};
padding: 32px;
width: 100%;
max-width:380px;
display: flex;
flex-direction: column;
gap: 12px;

`;

export const Inputgrup = styled.div`
display: flex;
flex-direction: column;
gap: 4px;
`;

export const Label = styled.label`
color: ${(props) => props.theme.white};
font-size: 14px;
`;

export const Input = styled.input`
width: 100%;
height: 48px;
border-radius: 5px;
padding: 0 12px;
border: none;
`;

export const LabelUpload = styled.label`
    display: flex;
    cursor: pointer;
    border:  1px dashed ${(props) => props.theme.white};
    border-radius: 5px;
    padding: 12px;
    color: ${(props) => props.theme.white};
    margin: 25px 0;

> svg {
    width: 24px;
    height: 24px;
    fill: ${(props) => props.theme.white};
    margin-right: 8px;
}

input {
    display: none;
}


`;   

export const Select = styled(ReactSelect)``;


export const SubmitButton = styled(Button)`
margin-top: 42px;
`;

export const ErrorMessage = styled.span`
color: ${(props) => props.theme.darkRed};
font-size: 14px;
margin-top: 4px;
`;   

export const Checkbox = styled.div`
    display: flex;
   margin-top: 5px;
   gap: 8px;
   cursor: pointer;

   input {
    cursor: pointer;
   }
`;  