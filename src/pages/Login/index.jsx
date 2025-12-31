import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup"
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../hooks/UserContext.jsx";
import Logo from "../../assets/LogoHamburger.svg"
import { Button } from "../../components/Button"
import { api } from "../../services/api.js";
import { toast } from "react-toastify";
import {
    Container,
    Form,
    InputContainer,
    LeftContainer,
    RightContainer,
    Title,
    Link
} from "./style.js";


export function Login() {

    const { putUserData } = useUser();
    const schema = yup
        .object({
            email: yup.string().
                email('Digite um e-mail válido').
                required('O -email é obrigatório'),
            password: yup.string().
                min(6, 'A senha deve ter pelo menos 6 caracteres').
                required('Digite uma senha'),
        })
        .required();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });
    const navigate = useNavigate();
    const onSubmit = async (data) => {
        const { data: userData } = await toast.promise(
            api.post("/session", {
                email: data.email,
                password: data.password
            }),
            {
                pending: 'Verifique seus dados',
                success: {
                    render() {
                        setTimeout(() => {
                            if (userData?.admin) {
                                navigate('/admin/pedidos')
                            
                            } else {
                                navigate('/')
                            }
                        }, 2000);
                        return 'Seja Bem-Vindo(a)'
                    }
                },
                error: `Email ou senha incorretos`
            },
        );
        const user = {
            id: userData.id,
            name: userData.name,
            email: userData.email,
            admin: userData.admin,
            token: userData.token
        };

        putUserData(user);

        const fullUserData = { ...user, token: userData.token };

        putUserData(fullUserData);
        localStorage.setItem("devburger:userData", JSON.stringify(fullUserData));
    };

    return (
        <Container>
            <LeftContainer>
                <img src={Logo} alt="logo-devburger" />
            </LeftContainer>
            <RightContainer>
                <Title>Olá, seja bem vindo ao <span>Dev Burguer!</span>
                    <br /> Acesse com seu <span> Login e senha </span></Title>
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <InputContainer>
                        <label htmlFor="">Email</label>
                        <input type="email" {...register("email")} />
                        <p> {errors?.email?.message} </p>
                    </InputContainer>

                    <InputContainer>
                        <label htmlFor="">Senha</label>
                        <input type="password" {...register("password")} />
                        <p> {errors?.password?.message} </p>
                    </InputContainer>

                    <Button type="submit">Entrar</Button>
                </Form>
                <p>Não possui uma conta? <Link to="/cadastro"> Clique aqui </Link></p>
            </RightContainer>
        </Container>
    )
}
