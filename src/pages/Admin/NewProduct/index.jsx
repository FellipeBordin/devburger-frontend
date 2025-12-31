import { useForm, Controller } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { ImageIcon } from "@phosphor-icons/react"
import { useEffect, useState } from "react"
import { api } from "../../../services/api"
import {
    Container
    , Form,
    Inputgrup,
    Label,
    Input,
    LabelUpload,
    Select,
    SubmitButton,
    ErrorMessage,
}
    from "./styles"
import { toast } from "react-toastify"

const schema = yup
    .object({
        name: yup.string().required('Digite o nome do produto'),
        price: yup.number().positive().required('Digite o preço do produto')
            .typeError('Digite um valor numérico para o preço'),
        category: yup.object().required('Selecione uma categoria'),
        file: yup.mixed().test('required', 'Selecione uma imagem do produto', (value) => {
            return value && value.length > 0;
        }).test('fileSize', 'Carregie arquivos até 3MB', value => {
            return value && value.length > 0 && value[0].size <= 30000;
        }).test('fileType', 'Somente são aceitos arquivos PNG e JPEG', value => {
            return (value && value.length > 0 && (value[0].type === 'image/jpeg' || value[0].type === 'image/png'));
        }),
    });



export function NewProduct() {
    const [filename, setFilename] = useState(null);
    const [categories, setCategories] = useState([]);


    useEffect(() => {

        async function loadCategories() {

            const { data } = await api.get('/categories');
            setCategories(data);
            
        }

        loadCategories()

    }, []);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })
    const onSubmit = async (data) => {

        const productFormData = new FormData();
        productFormData.append('name', data.name);
        productFormData.append('price', data.price * 100);
        productFormData.append('category_id', data.category.id);
        productFormData.append('file', data.file[0]);

        await toast.promise( api.post('/products', productFormData), {
            pending: 'Adicionando produto...',
            success: 'Produto adicionado com sucesso!',
            error: 'Erro ao adicionar o produto.'
        });
        
    };

    return (
        <Container>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Inputgrup>
                    <Label>Nome</Label>
                    <Input type="text" {...register("Name")} />
                    <ErrorMessage>{errors?.Name?.message}</ErrorMessage>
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
                            onChange={(value) => {
                                setFilename(value.target.files[0]?.name);
                                register("file").onChange(value);
                            }}
                        />
                        {filename || "Selecione uma imagem do produto"}
                    </LabelUpload>
                    <ErrorMessage>{errors?.file?.message}</ErrorMessage>
                </Inputgrup>

                <Inputgrup>
                    <Label>Descrição</Label>

                    <Controller
                        name='category'
                        control={control}
                        render={({ field }) => (
                            <Select
                                {...field}
                                options={categories}
                                getOptionLabel={category => category.name}
                                getOptionValue={category => category.id}
                                placeholder="Selecione a categoria"
                                meenuPortalTarget={document.body}
                            />
                        )}
                    />
                    <ErrorMessage>{errors?.category?.message}</ErrorMessage>

                </Inputgrup>

                <SubmitButton type="submit">Adicionar Produto</SubmitButton>
            </Form>
        </Container>
    )

}