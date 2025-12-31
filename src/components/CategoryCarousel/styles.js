import styled from "styled-components";
import { Link } from "react-router-dom";

export const Container = styled.div`
.carousel-item {
    padding-right: 40px;
    padding-left:40px;
}

`;

export const Title = styled.h2`
    font-size: 32px;
    color:${(props) => props.theme.purple};
    font-weight: 800;
    padding-bottom:12px;
    text-align: center;
    position: relative;
    margin-bottom: 40px;
    margin-top: 20px;

    &&::after {
        content: '';
        position: absolute;
        bottom: 0;
        width: 56px;
        height: 4px;
        background-color: ${(props) => props.theme.purple};
        left: calc(50% - 24px);
    }
    `;

export const ContainerItem = styled.div`
background: url('${(props) => props.$imageUrl}');
background-size: cover;
background-position: center;
border-radius: 20px;


display: flex;
align-items: center;
padding: 20px 10px;
width: 100%;
height: 200px;
`;

export const CategoryButton = styled(Link)`
    color: white;
    background-color: rgba(0, 0, 0, 0.5);
    padding: 10px 30px;
    border-radius: 30px;
    font-size: 22.5px;
    font-weight: 500;
    margin-top: 50px;
    text-decoration: none;

    &:hover {
        background-color: ${(props) => props.theme.purple};
    }
`;