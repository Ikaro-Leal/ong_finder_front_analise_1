import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
} from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import AuthPage from "../pages/AuthPage/AuthPage";
import Home from "../pages/Home";

const router = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route path="/" element={<RootLayout />} >
                <Route path="/" element={<Home />} />
            </Route>
            {/* Rota para a página de autenticação( login-cadastro)  */}
            <Route path="/auth" element={<AuthPage />} />
        </>
    )
)

export default router;