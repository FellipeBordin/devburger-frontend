import styled from "styled-components";

export const Container = styled.div``;

export const ProductImage = styled.img`
height: 80px;
padding: 12px;
border-radius: 16px;
`;

export const EditButton = styled.button`
border: none;
background-color: ${(props) => props.theme.darkWhite};
height: 35px;
width: 32px;
border-radius: 8px;
margin: 0 auto;

display: flex;
align-items: center;
justify-content: center;


svg {
    height:18px;
    width: 18px;
}

&:hover {
    background-color: ${(props) => props.theme.purple};
    cursor: pointer;

    svg {
       fill: ${(props) => props.theme.white}; 
    }
}
`;

export const ErrorMessage = styled.p`
  color: red;
`;

export const Form = styled.form``

export const Input = styled.input``;

export const Inputgrup = styled.div``;

export const Label = styled.label``;

export const LabelUpload = styled.label``;
export const ImageIcon = styled.img``;
export const Select = styled.select``;
export const SubmitButton = styled.button``;

export const EditProduct = styled.div``;
