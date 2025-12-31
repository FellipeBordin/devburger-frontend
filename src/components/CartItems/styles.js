import styled from "styled-components";


export const ProductImage = styled.img`
height:  80px;
width: 80px;
border-radius:  16px;
`;

export const ButtonGroup = styled.div`
display:flex;
align-items: center;
gap: 12px;

button {
display: flex;
align-items: center;
justify-content: center;
height: 30px;
width: 30px;
color: ${(props) => props.theme.white}f;
border-radius: 4px;
background-color: ${(props) => props.theme.purple};
transition: all 0.5s;
border: none;

&::hover {
    background-color: ${(props) => props.theme.secondDarkPurple};
}
}

`;

export const Totalprice = styled.p`
font-weight: bolder;
`;

export const TrashImg = styled.img`

height: 20px;
`;

export const EmptyCartMessage = styled.p`
font-size: 35px;
font-weight: bold;
color: #555;
margin-top: 100px;
margin-left: 460px;
margin-right:right;
`;


