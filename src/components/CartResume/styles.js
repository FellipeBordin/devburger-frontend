import styled from "styled-components";

export const Container = styled.div`
  background-color: white;
  border-radius: 20px;
  display: flex;
  flex-direction:column;
  margin-bottom: 20px;
  
  * {
    color: ${(props) => props.theme.secondBlack};
    font-weight: 500;
  }
  
  
  
  .container-to {
    display: grid;
    grid-gap: 15px 30%;
    grid-template-areas:
      'title title'
      'items items-price'
      'delivery-tax delivery-tax-price';

    .title {
      grid-area: title;
      font-size: 20px;
      font-weight: 700;
      margin-bottom: 20px;
      background: ${(props) => props.theme.secondBlack};
      color: white;
      padding: 12px;
      text-align: center;
      border-top-right-radius: 20px;
      border-top-left-radius:20px ;
    }

    .items {
      grid-area: items;
      padding-left: 20px;
    }

    .items-price {
      grid-area: items-price;
      padding-right: 20px;
    }

    .delivery-tax {
      grid-area: delivery-tax;
      padding-left: 20px;
    }

    .delivery-tax-price {
      grid-area: delivery-tax-price;
      padding-right: 20px;
    }
  }

  .container-bottom {
    display: flex;
    justify-content: space-between;
    font-size: 20px;
    font-weight: 700;
    margin-top: 24px;

.total {
    font-weight: bold;
    
}
.price {
    font-weight: bold;
}

    * {
      color: ${(props) => props.theme.secondBlack};
      font-weight: 500;
    }
  }
`;


export const Button = styled.button``;