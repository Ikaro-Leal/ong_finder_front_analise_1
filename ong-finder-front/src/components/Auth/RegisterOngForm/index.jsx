import React from "react";
import styles from "./RegisterOngForm.module.css";

import Input from "../../Ui/Input";
import Button from "../../Ui/Button";


function RegisterOngForm(){

    return(
        <div>
            <form className={styles.formContainer}>
                <h1>Cadastre sua ONG</h1>
                <p>Registre sua organização para se conectar com voluntários e ampliar seu impacto.</p>

                <div className={styles.formGrid}>
                    {/* <Input label="" id="ong-" name="" type="text" required/> */}

                    <Input label="Nome da ONG" id="ong-name" name="ongName" type="text" required/>
                    <Input label="CNPJ" id="ong-cnpj" name="cnpj" type="text" required/>
                    <Input label="Categoria-MUDAR" id="ong-category" name="category" type="text" required/>
                    <Input label="Website" id="ong-website" name="website" type="url"/>
                    <Input label="Foto (logo) MUDAR" id="ong-logo" name="logo" type="file"/>
                    <Input label="Telefone" id="ong-phone" name="phone" type="tel" required/>
                    <Input label="E-mail" id="ong-email" name="email" type="email" required/>
                    <Input label="CEP" id="ong-cep" name="Cep" type="text" required/>
                    <Input label="Estado-MUDAR" id="ong-estado" name="estado" type="text" required/>
                    <Input label="Cidade-MUDAR" id="ong-cidade" name="cidade" type="text" required/>
                    <Input label="Bairro" id="ong-bairro" name="bairro" type="text" required/>
                    <Input label="Logradouro" id="ong-logradouro" name="logradouro" type="text" required/>
                    <Input label="Número" id="ong-numero" name="numero" type="number" required/>
                    <Input label="Complementar" id="ong-complementar" name="complementar" type="text"/>                 
                </div>

                <Button
                    children="Finalizar cadstro da ONG"
                    type="submit"
                />
                
            </form>
        </div>
    );
}

export default RegisterOngForm;