import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ImageIcon, TrashIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { api } from "../../../services/api";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";

import {
    Container,
    Form,
    Inputgrup,
    Label,
    Input,
    LabelUpload,
    Select,
    SubmitButton,
    ErrorMessage,
    Checkbox
} from "./styles";

const schema = yup.object({
    name: yup.string().required("Digite o nome do produto"),
    price: yup
        .number()
        .positive()
        .required("Digite o preço do produto")
        .typeError("Digite um valor numérico para o preço"),
    category: yup.object().required("Selecione uma categoria"),
    offers: yup.boolean(),
    file: yup.mixed(),
});

export function EditProduct() {
    const [filename, setFilename] = useState(null);
    const [categories, setCategories] = useState([]);

    const location = useLocation();
    const navigate = useNavigate();

    const product = location.state?.product;

    // 🔒 Proteção contra acesso direto
    if (!product) {
        return <p>Produto não encontrado.</p>;
    }

    useEffect(() => {
        async function loadCategories() {
            const { data } = await api.get("/categories");
            setCategories(data);
        }

        loadCategories();
    }, []);

    const {
        register,
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    // Preenche formulário
    useEffect(() => {
        reset({
            name: product.name,
            price: product.price / 100,
            category: product.category,
            offers: product.offers || false,
        });
    }, [product, reset]);

    // 🔄 Atualizar produto
    const onSubmit = async (data) => {
        const productFormData = new FormData();

        productFormData.append("name", data.name);
        productFormData.append("price", data.price * 100);
        productFormData.append("category_id", data.category.id);
        productFormData.append("offer", data.offer);

        if (data.file?.length > 0) {
            productFormData.append("file", data.file[0]);
        }

        await toast.promise(
            api.put(`/products/${product.id}`, productFormData),
            {
                pending: "Atualizando produto...",
                success: "Produto atualizado com sucesso!",
                error: "Erro ao atualizar o produto.",
            }
        );
    };

    // 🗑️ EXCLUIR PRODUTO
    async function handleDeleteProduct() {
        const confirmDelete = window.confirm(
            "Tem certeza que deseja excluir este produto?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/products/${product.id}`);

            toast.success("Produto excluído com sucesso!");
            navigate("/admin/produtos");
        } catch (error) {
            toast.error("Erro ao excluir o produto.");
        }
    }

    return (
        <Container>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Inputgrup>
                    <Label>Nome</Label>
                    <Input type="text" {...register("name")} />
                    <ErrorMessage>{errors?.name?.message}</ErrorMessage>
                </Inputgrup>

                <Inputgrup>
                    <Label>Preço</Label>
                    <Input type="number" {...register("price")} />
                    <ErrorMessage>{errors?.price?.message}</ErrorMessage>
                </Inputgrup>

                <Inputgrup>
                    <LabelUpload>
                        <ImageIcon />
                        <input
                            type="file"
                            {...register("file")}
                            accept="image/png, image/jpeg"
                            onChange={(e) => {
                                setFilename(e.target.files[0]?.name);
                                register("file").onChange(e);
                            }}
                        />
                        {filename || "Selecione uma imagem do produto"}
                    </LabelUpload>
                    <ErrorMessage>{errors?.file?.message}</ErrorMessage>
                </Inputgrup>

                <Inputgrup>
                    <Checkbox>
                        <input type="checkbox" {...register("offer")} />
                        Produto em oferta
                    </Checkbox>
                </Inputgrup>

                <Inputgrup>
                    <Label>Categoria</Label>

                    <Controller
                        name="category"
                        control={control}
                        render={({ field }) => (
                            <Select
                                {...field}
                                options={categories}
                                getOptionLabel={(category) => category?.name}
                                getOptionValue={(category) => category?.id}
                                placeholder="Selecione a categoria"
                                menuPortalTarget={document.body}
                            />
                        )}
                    />
                    <ErrorMessage>{errors?.category?.message}</ErrorMessage>
                </Inputgrup>

                <SubmitButton type="submit">
                    Atualizar Produto
                </SubmitButton>

                {/* 🗑️ BOTÃO DE EXCLUSÃO */}
                <SubmitButton
                    type="button"
                    style={{ backgroundColor: "#d32f2f", marginTop: "16px" }}
                    onClick={handleDeleteProduct}
                >
                    <TrashIcon size={18} />
                    &nbsp;Excluir Produto
                </SubmitButton>
            </Form>
        </Container>
    );
}
