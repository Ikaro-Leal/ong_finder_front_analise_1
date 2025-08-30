import React from "react";
import styles from "./RegisterUserForm.module.css"

import Input from "../../Ui/Input";
import Button from "../../Ui/Button";


function RegisterUserForm(){

    return(
        <form className={styles.formContainer}>
            <h1>Crie sua Conta</h1>
            <p>Junte-se a nós como voluntário e faça a diferença!</p>
        
            <div className={styles.formGrid}>
                {/* <Input label="" id="reg-" name="" type="text" required/> */}

                <Input label="Nome Completo" id="reg-completo" name="completo" type="text" required/>
                <Input label="CPF" id="reg-cpf" name="cpf" type="number" required/>
                <Input label="Data de nascimento" id="reg-birthdate" name="birthdate" type="date" required/>
                <Input label="Genero-MUDAR" id="reg-genero" name="genero" type="text" required/>
                <Input label="Telefone" id="reg-telefone" name="telefone" type="number" required/>
                <Input label="CEP" id="reg-cep" name="Cep" type="text" required/>
                <Input label="Estado-MUDAR" id="reg-estado" name="estado" type="text" required/>
                <Input label="Cidade-MUDAR" id="reg-cidade" name="cidade" type="text" required/>
                <Input label="Bairro" id="reg-bairro" name="bairro" type="text" required/>
                <Input label="Logradouro" id="reg-logradouro" name="logradouro" type="text" required/>
                <Input label="Número" id="reg-numero" name="numero" type="number" required/>
                <Input label="Complementar" id="reg-complementar" name="complementar" type="text"/>  
            </div>

            <Button
                children="Finalizar cadstro da ONG"
                type="submit"
            />

        </form>
    );
}

export default RegisterUserForm;