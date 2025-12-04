import axios from "axios";

//interação com auth/login
export const postLoginFunction = async ({ email, password }) => {
    try {
        const response = await axios.post('http://localhost:8000/auth/login', {
            email: email,
            password: password,
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.msg || 'Ocorreu um erro inesperado.');
    }
};

//interação com auth/register
export const postRegisterFunction = async ({ name, email, password, confirmpassword }) => {
    try {
        const response = await axios.post('http://localhost:8000/auth/register', {
            name: name,
            email: email,
            password: password,
            confirmpassword: confirmpassword
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.msg || 'Ocorreu um erro inesperado.');
    }
};

//logout teste
export const logout = () => {
    localStorage.removeItem("token");
};
