// src/pages/DoctorSignup.js
import React from "react";
import {
    Container,
    Box,
    Typography,
    TextField,
    Button,
    Grid,
    Paper,
} from "@mui/material";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import axios from "axios";

const DoctorSignup = () => {
    const initialValues = {
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        specialization: "",
        licenseNumber: "",
        phoneNumber: "",
        hospitalName: "",
    };

    const validationSchema = Yup.object({
        fullName: Yup.string().required("Full Name is required"),
        email: Yup.string().email("Invalid email").required("Email is required"),
        password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref("password"), null], "Passwords must match")
            .required("Confirm Password is required"),
        specialization: Yup.string().required("Specialization is required"),
        licenseNumber: Yup.string().required("License Number is required"),
        phoneNumber: Yup.string()
         .matches(/^0[789][01]\d{8}$/, 'Phone must start with 0, followed by 7/8/9, then 0/1, and 8 more digits')
        .required("Phone Number is required"),
        hospitalName: Yup.string().required("Hospital Name is required"),
    });

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        const URL=process.env.PUBLIC_URL
        try {
            const response = await axios.post(
                `${URL}/api/doctors/signup`,
                values
            );
            alert("Doctor registered successfully!");
            console.log(response.data);
            resetForm();
        } catch (error) {
            console.error("Error:", error);
            alert("Failed to register. Try again later.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={6} sx={{ p: 4, mt: 6, borderRadius: 3 }}>
                <Typography variant="h4" align="center" gutterBottom  sx={{ fontWeight: "bold", color: "darkgreen" }}>
                    Doctor Signup
                </Typography>
                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ errors, touched, isSubmitting }) => (
                        <Form>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <Field
                                        as={TextField}
                                        name="fullName"
                                        label="Full Name"
                                        fullWidth
                                        error={touched.fullName && Boolean(errors.fullName)}
                                        helperText={touched.fullName && errors.fullName}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Field
                                        as={TextField}
                                        name="email"
                                        label="Email"
                                        fullWidth
                                        error={touched.email && Boolean(errors.email)}
                                        helperText={touched.email && errors.email}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Field
                                        as={TextField}
                                        name="password"
                                        label="Password"
                                        type="password"
                                        fullWidth
                                        error={touched.password && Boolean(errors.password)}
                                        helperText={touched.password && errors.password}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Field
                                        as={TextField}
                                        name="confirmPassword"
                                        label="Confirm Password"
                                        type="password"
                                        fullWidth
                                        error={touched.confirmPassword && Boolean(errors.confirmPassword)}
                                        helperText={touched.confirmPassword && errors.confirmPassword}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Field
                                        as={TextField}
                                        name="specialization"
                                        label="Specialization"
                                        fullWidth
                                        error={touched.specialization && Boolean(errors.specialization)}
                                        helperText={touched.specialization && errors.specialization}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Field
                                        as={TextField}
                                        name="licenseNumber"
                                        label="Medical License Number"
                                        fullWidth
                                        error={touched.licenseNumber && Boolean(errors.licenseNumber)}
                                        helperText={touched.licenseNumber && errors.licenseNumber}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Field
                                        as={TextField}
                                        name="phoneNumber"
                                        label="Phone Number"
                                        fullWidth
                                        error={touched.phoneNumber && Boolean(errors.phoneNumber)}
                                        helperText={touched.phoneNumber && errors.phoneNumber}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Field
                                        as={TextField}
                                        name="hospitalName"
                                        label="Hospital/Clinic Name"
                                        fullWidth
                                        error={touched.hospitalName && Boolean(errors.hospitalName)}
                                        helperText={touched.hospitalName && errors.hospitalName}
                                    />
                                </Grid>
                            </Grid>
                            <Box mt={3}>
                                <Button
                                    type="submit"
                                    fullWidth
                                    variant="contained"
                                    color="primary"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Registering..." : "Sign Up"}
                                </Button>
                            </Box>
                        </Form>
                    )}
                </Formik>
            </Paper>
        </Container>
    );
};

export default DoctorSignup;
