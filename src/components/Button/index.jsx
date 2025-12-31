import { ContainerButton } from "./estyles";

export function Button({children, ...props}) {
    return <ContainerButton {...props} > {children} </ContainerButton>
}