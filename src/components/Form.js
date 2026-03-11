import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";

export const Form = () => {
    const schema = yup.object().shape({
        fullName: yup.string().required("Full Name is Required!"),
        email: yup.string().email("Email is invalid!").required("Email is Required!"),
        age: yup.number("Age must be a number!").positive("Age must be positive!").integer("Age must be an integer!").min(18, "Age must be at least 18!").required("Age is Required!"),
        password: yup.string().min(4, "Password must be at least 4 characters!").max(20, "Password must be at most 20 characters!").required("Password is Required!"),
        confirmPassword: yup.string().min(4, "Confirm Password must be at least 4 characters!").max(20, "Confirm Password must be at most 20 characters!").when("password", {
            is: (val) => val && val.length >= 4,
            then: () => {
                yup.string().required("Confirm Password is Required!").oneOf([yup.ref("password")], null)
            },
            otherwise: () => yup.string().notRequired()
        })
    });

    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit = (data) => {
        console.log(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="text" placeholder="Full name..." {...register("fullName")} />
            <p className="error">{errors.fullName?.message}</p>
            <br/>
            <input type="text" placeholder="Email..." {...register("email")} />
            <p className="error">{errors.email?.message}</p>
            <br/>
            <input type="number" placeholder="Age..." {...register("age")} />
            <p className="error">{errors.age?.message}</p>
            <br/>
            <input type="password" placeholder="Password..." {...register("password")} />
            <p className="error">{errors.password?.message}</p>
            <br/>
            <input type="password" placeholder="Confirm password..." {...register("confirmPassword")} />
            <p className="error">{errors.confirmPassword?.message}</p>
            <br/>
            <input type="submit" />
        </form>
    );
};