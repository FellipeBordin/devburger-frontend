import styled from "styled-components";
import BannerHamburger from "../../assets/BannerHamburger.svg";
import Background from "../../assets/background.svg";
import { Link } from "react-router-dom";

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: ${(props) => props.theme.secondWhite};

  button {
    background-color: ${(props) => props.theme.purple};
  color: ${(props) => props.theme.white};
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  margin: 20px 0;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: 0.3s;

  &:hover {
    background-color: #e63939;
  }
}`

export const Banner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 480px;
  width: 100%;
  position: relative;

  background: url('${BannerHamburger}') no-repeat center/cover;
  background-color: ${(props) => props.theme.mainBlack};

  h1 {
    font-family: ${(props) => props.theme.roadRageFont};
    font-size: 80px;
    line-height: 65px;
    color: ${(props) => props.theme.white};
    position: absolute;
    right: 20%;
    top: 7%;

    span {
      display: block;
      color: ${(props) => props.theme.white};
      font-size: 15px;
      margin-top: 10px;
    }
  }
`;

export const CategoryMenu = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 40px;
  margin-top: 30px;
`;

export const CategoryButton = styled(Link)`
  text-decoration: none;
  cursor: pointer;
  background: none;
  color: ${(props) => props.$isActive ? (props) => props.theme.purple : "#000"};
  font-size: 22px;
  font-weight: 500;
  padding-bottom: 5px;
  line-height: 20px;
  border: none;
  border-bottom: ${(props) =>
    props.$isActive && `3px solid ${(props) => props.theme.purple}`};
  transition: all 0.2s ease-in-out;

  &:hover {
    color: #9758a6;
    border-bottom: 3px solid #9758a6;
  }
`;

export const ProductsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  padding: 40px;
  gap: 40px;
  justify-content: center;
  max-width: 1280px;
  margin: 50px auto;
`;
