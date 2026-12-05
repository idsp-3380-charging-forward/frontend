"use client";

import {
    Box,
    Button,
    Container,
    CssBaseline,
    Typography,
} from "@mui/material";
import Link from "next/link";
import { useState } from "react";
import { INITIAL_FORM_DATA, PROVINCE_OPTIONS } from "./calculatorData";
import DrivingStep from "./DrivingStep";
import FuelStep from "./FuelStep";
import PricingStep from "./PricingStep";
import ReviewStep from "./ReviewStep";
import VehicleStep from "./VehicleStep";
import Image from "next/image";

const stepTitles = {
    1: "Choose your vehicle",
    2: "Compare fuel types",
    3: "Your driving profile",
    4: "Check your energy prices",
    5: "Review",
};

export default function CostCalculatorPage() {
    const [step, setStep] = useState(1);
    const [viewMode, setViewMode] = useState("wizard");
    const [formData, setFormData] = useState(INITIAL_FORM_DATA);

    const nextStep = () => {
        if (step < 4) {
            setStep((prev) => prev + 1);
            setViewMode("wizard");
        } else if (step === 4) {
            setStep(5);
            setViewMode("review");
        }
    };

    const prevStep = () => {
        if (viewMode === "results") {
            setViewMode("review");
            return;
        }
        if (step > 1) {
            setStep((prev) => prev - 1);
            setViewMode("wizard");
        }
    };

    const goToStep = (targetStep) => {
        setStep(targetStep);
        setViewMode(targetStep === 5 ? "review" : "wizard");
    };

    const handleFormChange = (fieldOrObject, value) => {
        setFormData((prev) => {
            if (typeof fieldOrObject === "object" && fieldOrObject !== null) {
                return { ...prev, ...fieldOrObject };
            }
            if (fieldOrObject === "province") {
                const selectedProvince = PROVINCE_OPTIONS.find((p) => p.value === value);
                return {
                    ...prev,
                    province: value,
                    electricityRate: selectedProvince ? selectedProvince.elecRate : prev.electricityRate,
                    gasPrice: selectedProvince ? selectedProvince.gasPrice : prev.gasPrice,
                };
            }
            return { ...prev, [fieldOrObject]: value };
        });
    };

    const isResultsView = viewMode === "results";
    const activeBreadcrumbLabel =
        isResultsView ? "Results" : stepTitles[step] || "Choose your vehicle";

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "#dfeef3", pb: 8 }}>
            <CssBaseline />

            <Box
                sx={{
                    backgroundImage: 'url("/backgrounds/cost calculator header D.png")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    minHeight: { xs: 240, md: 300 },
                    mb: 4,
                    display: 'flex',
                    alignItems: 'center'
                }}
            >
                <Container maxWidth="lg">
                    <Box sx={{ maxWidth: 420 }}>
                        <Typography
                            variant="h2"
                            component="h1"
                            sx={{
                                color: '#1b4332',
                                fontWeight: 'bold',
                                fontSize: { xs: '2.3rem', md: '3rem' },
                                lineHeight: 1.05,
                                mb: 4
                            }}
                        >
                            Cost
                            <br />
                            Calculator
                        </Typography>

                        <Typography
                            sx={{
                                color: '#1b4332',
                                fontSize: { xs: '1rem', md: '1.1rem' }
                            }}
                        >
                            Input your <strong>current vehicle expenses</strong> and receive
                            <br />
                            an EV cost comparison report.
                        </Typography>
                    </Box>
                </Container>
            </Box>

            <Container maxWidth="md">
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1, mb: isResultsView ? 3 : 2, maxWidth: 820, mx: "auto", position: "relative", left: { xs: 0, md: -165 } }}>
                    <Typography variant="caption" color="text.secondary">
                        <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link>
                        {" / "}
                        <Box
                            component="span"
                            onClick={() => goToStep(1)}
                            sx={{ cursor: "pointer", "&:hover": { textDecoration: "underline" } }}
                        >
                            Cost Calculator
                        </Box>
                        {" / "}
                        <Box component="span" sx={{ color: "#0f2f2e", fontWeight: "bold" }}>
                            {activeBreadcrumbLabel}
                        </Box>
                    </Typography>
                </Box>

                <Box
                    sx={{
                        maxWidth: 900,
                        mx: 'auto',
                        position: 'relative'
                    }}
                >
                    {!isResultsView && (
                        <Image
                            src="/vectors/costCalc.svg"
                            alt="Cost calculator"
                            width={step === 5 ? 65 : step === 4 ? 65 : step === 3 ? 65 : step === 2 ? 65 : 110}
                            height={step === 5 ? 65 : step === 4 ? 65 : step === 3 ? 65 : step === 2 ? 65 : 110}
                            style={{
                                position: 'absolute',
                                left:
                                    step === 5 ? "-80px" :
                                    step === 4 ? "-80px" :
                                    step === 3 ? "-80px" :
                                    step === 2 ? "-80px" :
                                    "-130px",
                                top:
                                    step === 1
                                        ? "10px"
                                        : step === 4
                                        ? "85px"
                                        : "85px",
                                objectFit: 'contain'
                            }}
                        />
                    )}
                </Box>

                {!isResultsView && (
                    <Box
                        sx={{
                            mb: { xs: 4, md: 5 },
                            maxWidth: 820,
                            mx: "auto"
                        }}
                    >
                        {step > 1 && (
                            <Button
                                variant="text"
                                size="small"
                                onClick={prevStep}
                                sx={{
                                    color: "#177574",
                                    textTransform: "none",
                                    p: 0,
                                    minWidth: "auto",
                                    fontWeight: "bold",
                                    fontSize: "0.9rem",
                                    mb: 1,
                                    position: "relative",
                                    left: { xs: 0, md: -100 },
                                    top: { xs: 0, md: 3 }
                                }}
                            >
                                ← back
                            </Button>
                        )}

                        <Typography
                            variant="overline"
                            sx={{
                                color: "#177574",
                                fontWeight: "bold",
                                letterSpacing: "0.5px",
                                position: "relative",
                                left: {
                                    xs: 0,
                                    md: step === 1 ? 0 : -54
                                }
                            }}
                        >
                            COST CALCULATOR / STEP {step} OF 5
                        </Typography>

                        <Box sx={{ display: "flex", gap: 1.5, mt: 1.5 }}>
                            {[1, 2, 3, 4, 5].map((s) => (
                                <Box
                                    key={s}
                                    sx={{
                                        height: 6,
                                        flex: 1,
                                        bgcolor: s <= step ? "#177574" : "#e0e0e0",
                                        borderRadius: 1
                                    }}
                                />
                            ))}
                        </Box>
                    </Box>
                )}

                <Box
                    sx={{
                        maxWidth: 820,
                        mx: "auto"
                    }}
                >
                    {step === 1 && (
                        <VehicleStep formData={formData} onChange={handleFormChange} onNext={nextStep} />
                    )}
                    {step === 2 && (
                        <FuelStep formData={formData} onChange={handleFormChange} onNext={nextStep} />
                    )}
                    {step === 3 && (
                        <DrivingStep formData={formData} onChange={handleFormChange} onNext={nextStep} />
                    )}
                    {step === 4 && (
                        <PricingStep formData={formData} onChange={handleFormChange} onNext={nextStep} />
                    )}
                    {step === 5 && (
                        <ReviewStep
                            formData={formData}
                            viewMode={viewMode}
                            onShowResults={() => setViewMode("results")}
                            onBackToReview={() => setViewMode("review")}
                            onEdit={() => goToStep(1)}
                            onGoToStep={goToStep}
                        />
                    )}
                </Box>
            </Container>
        </Box>
    );
}