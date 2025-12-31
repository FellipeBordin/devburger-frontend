import styled from "styled-components";

export const Container = styled.footer`
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 40px;
  background-color: ${(props) => props.theme.darkPurple};

  display: flex;
  align-items: center;
  justify-content: center;

  p {
    color: white;
    font-size: 14px;
    font-weight: 200;
  }
`;
