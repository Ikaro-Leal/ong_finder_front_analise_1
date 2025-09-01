import React from "react";
import styles from "./RegisterOngForm.module.css";

import Input from "../../Ui/Input";
import Button from "../../Ui/Button";


function RegisterOngForm(){

    return(
            <form className={styles.formContainer}>
                <h1>Cadastre sua ONG</h1>
                <p>Registre sua organização para se conectar com voluntários e ampliar seu impacto.</p>

                <div className={styles.formGrid}>
                    {/* <Input label="" id="ong-" name="" type="text" required/> */}

                    <Input label="Nome da ONG" id="ong-name" name="ongName" type="text" className={styles.full} required/>
                    <Input label="CNPJ" id="ong-cnpj" name="cnpj" type="text" className={styles.full} required/>
                    <Input label="Categoria-MUDAR" id="ong-category" name="category" type="text" className={styles.full} required/>
                    <Input label="Website" id="ong-website" name="website" type="url" className={styles.full}/>
                    <Input label="Foto (logo) MUDAR" id="ong-logo" name="logo" type="file" className={styles.full}/>
                    <Input label="Telefone" id="ong-phone" name="phone" type="tel" className={styles.full} required/>
                    <Input label="E-mail" id="ong-email" name="email" type="email" className={styles.full} required/>
                    <Input label="CEP" id="ong-cep" name="Cep" type="text" className={styles.full} required/>
                    <Input label="Estado-MUDAR" id="ong-estado" name="estado" type="text" className={styles.full} required/>
                    <Input label="Cidade-MUDAR" id="ong-cidade" name="cidade" type="text" className={styles.full} required/>
                    <Input label="Bairro" id="ong-bairro" name="bairro" type="text" className={styles.full} required/>
                    <Input label="Logradouro" id="ong-logradouro" name="logradouro" type="text" className={styles.full} required/>
                    <Input label="Número" id="ong-numero" name="numero" type="number" className={styles.full} required/>
                    <Input label="Complementar" id="ong-complementar" name="complementar" type="text" className={styles.full}/>                 
                </div>

                <Button
                    children="Finalizar cadstro da ONG"
                    type="submit"
                />
                
            </form>
    );
}

export default RegisterOngForm;