import React from "react";
import styles from "./AuthToggle.module.css"

function AuthToggle ( { passado1, passado2} ) {

    return(
        <div className={styles.toggleContainer}>
            
                <button
                    onClick={() => passado2('view1')}
                >Botão1
                </button>

                <button
                    onClick={() => passado2('view2')}
                >Botão2
                </button>
                
        </div>
    );
}

export default AuthToggle;