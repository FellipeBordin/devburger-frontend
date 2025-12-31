import styled from "styled-components";

export const Container = styled.div`
.carousel-item {
    padding-right: 40px;
    padding-left:40px;
}

overflow-x: hidden;
.react-multi-carousel-list  {
    overflow: visible;
}

`;

export const Title = styled.h2`
    font-size: 32px;
    color: ${(props) => props.theme.gren};;
    font-weight: 800;
    padding-bottom:12px;
    text-align: center;
    position: relative;
    margin-bottom: 40px;
    margin: 70px 0;

    &&::after {
        content: '';
        position: absolute;
        bottom: 0;
        width: 56px;
        height: 4px;
        background-color: ${(props) => props.theme.gren};
        left: calc(50% - 24px);
    }
    `;






