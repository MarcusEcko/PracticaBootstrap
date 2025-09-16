import React from "react";
import { Container } from "react-bootstrap";

const Form = () => {
    return(
        <Container className="rounded bg-dark text-white p-4 mt-4">
            <form>
                <div className="mb-3">
                    <label htmlFor="EmailInput1" className="form-label">Email</label>
                    <input type="email" className=" form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
                </div>
                <div className="mb-3">
                    <label htmlFor="PasswordInput1" className="form-label">Contraseña</label>
                    <input type="password" className="form-control" id="exampleInputPassword1" aria-describedby="emailHelp"/>
                </div>
                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
                    <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>                
            </form>
        </Container>
    );
}

export default Form;