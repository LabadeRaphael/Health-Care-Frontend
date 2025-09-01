// src/pages/DoctorLogin.js
import React from "react";
import {
    Container,
    Box,
    TextField,
    Typography,
    Button,
    Paper,
} from "@mui/material";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import axios from "axios";

// Validation Schema
const DoctorLoginSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().min(6, "Min 6 characters").required("Password is required"),
});

const DoctorLogin = () => {
    return (
        <Container maxWidth="sm" sx={{ mt: 8 }}>
            <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
                <Typography variant="h4" gutterBottom align="center" color="primary" sx={{ fontWeight: "bold", color: "darkgreen" }}>
                    Doctor Login
                </Typography>
                <Formik
                    initialValues={{ email: "", password: "" }}
                    validationSchema={DoctorLoginSchema}
                    onSubmit={async (values, { setSubmitting, resetForm }) => {
                        const URL = process.env.REACT_APP_PUBLIC_URL
                        console.log(URL);

                        try {
                            const response = await axios.post(
                                `${URL}/api/doctors/login`, // ✅ Your backend endpoint
                                values
                            );
                            alert("Login successful!");
                            console.log(response.data);
                            resetForm();
                        } catch (error) {
                            console.error(error);
                            alert("Signup failed. Try again.");
                        } finally {
                            setSubmitting(false);
                        }
                    }}
                >
                    {({ errors, touched, isSubmitting }) => (
                        <Form>
                            <Box mb={2}>
                                <Field
                                    as={TextField}
                                    fullWidth
                                    name="email"
                                    label="Email"
                                    variant="outlined"
                                    error={touched.email && Boolean(errors.email)}
                                    helperText={touched.email && errors.email}
                                />
                            </Box>
                            <Box mb={2}>
                                <Field
                                    as={TextField}
                                    fullWidth
                                    name="password"
                                    type="password"
                                    label="Password"
                                    variant="outlined"
                                    error={touched.password && Boolean(errors.password)}
                                    helperText={touched.password && errors.password}
                                />
                            </Box>
                            <Button
                                type="submit"
                                variant="contained"
                                color="primary"
                                fullWidth
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Logging in..." : "Login"}
                            </Button>
                        </Form>
                    )}
                </Formik>
            </Paper>
        </Container>
    );
};

export default DoctorLogin;
