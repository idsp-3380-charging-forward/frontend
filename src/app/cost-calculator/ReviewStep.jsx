"use client";

import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import {
    calculateTcoComparison,
    FUEL_OPTIONS,
    INITIAL_FORM_DATA,
    PROVINCES_DATA,
    VEHICLES_DATA,
} from "./calculatorData";
import ResultsView from "./ResultsView";

export default function ReviewStep({
    formData = INITIAL_FORM_DATA,
    viewMode = "review",
    onShowResults,
    onBackToReview,
    onEdit,
    onGoToStep,
}) {
    const handleGoTo = onGoToStep || onEdit;
    const vehicleObj = VEHICLES_DATA.find((v) => v.id === formData.vehicle) || VEHICLES_DATA[0];
    const firstFuelLabel =
        FUEL_OPTIONS.find((f) => f.value === formData.firstFuel)?.shortLabel || formData.firstFuel;
    const secondFuelLabel =
        FUEL_OPTIONS.find((f) => f.value === formData.secondFuel)?.shortLabel || formData.secondFuel;
    const provinceName =
        PROVINCES_DATA[formData.province]?.name || "British Columbia";

    const result = calculateTcoComparison(formData);
    if (!result) return null;

    if (viewMode === "results") {
        return (
            <ResultsView
                formData={formData}
                result={result}
                vehicleLabel={vehicleObj.label}
                provinceName={provinceName}
                firstFuelLabel={firstFuelLabel}
                secondFuelLabel={secondFuelLabel}
                onBackToReview={onBackToReview}
                onEdit={onEdit}
            />
        );
    }

    const reviewItems = [
        {
            label: "Vehicle",
            value: vehicleObj.label,
            step: 1,
            showEdit: true
        },
        {
            label: "Fuel types",
            value: `${firstFuelLabel} vs ${secondFuelLabel.toLowerCase()}`,
            step: 2,
            showEdit: true
        },
        {
            label: "Province / territory",
            value: provinceName,
            step: 3,
            showEdit: false
        },
        {
            label: "Ownership period",
            value: `${formData.ownershipYears} years`,
            step: 3,
            showEdit: false
        },
        {
            label: "Annual driving",
            value: `${Number(formData.annualKm).toLocaleString("en-CA")} km`,
            step: 3,
            showEdit: true
        },
        {
            label: "Highway driving",
            value: `${formData.highwayPct}%`,
            step: 3,
            showEdit: false
        },
        {
            label: "Electricity rate",
            value: `${formData.electricityRate} cents/kWh`,
            step: 4,
            showEdit: false
        },
        {
            label: "Gasoline price",
            value: `$${Number(formData.gasPrice).toFixed(3)} / L`,
            step: 4,
            showEdit: true
        },
    ];

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: '#1b4332' }}>
                <strong>Review your comparison</strong>
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, color: '#1b4332' }}>
                Check the inputs <strong>before comparing costs.</strong>
            </Typography>

            <Box
                sx={{
                    bgcolor: "#cce5e2",
                    p: { xs: 2.5, md: 3.5 },
                    borderRadius: 2.5,
                    mb: 4,
                }}
            >
                {/* Vehicle */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        py: 0.75,
                        borderBottom: "1px solid rgba(27, 67, 50, 0.18)"
                    }}
                >
                    <Box>
                        <Typography variant="caption" sx={{ color: "#37474f", display: "block" }}>
                            Vehicle
                        </Typography>

                        <Typography
                            fontWeight="bold"
                            sx={{ color: "#0f2f2e", fontSize: { xs: "0.95rem", md: "1.05rem" } }}
                        >
                            {vehicleObj.label}
                        </Typography>
                    </Box>

                    <Button
                        variant="text"
                        size="small"
                        onClick={() => handleGoTo(1)}
                        sx={{
                            color: "#0d5c58",
                            textTransform: "none",
                            fontWeight: "bold"
                        }}
                    >
                        Edit
                    </Button>
                </Box>

                {/* Fuel types */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        py: 0.75,
                        borderBottom: "1px solid rgba(27, 67, 50, 0.18)"
                    }}
                >
                    <Box>
                        <Typography variant="caption" sx={{ color: "#37474f", display: "block" }}>
                            Fuel types
                        </Typography>

                        <Typography
                            fontWeight="bold"
                            sx={{ color: "#0f2f2e", fontSize: { xs: "0.95rem", md: "1.05rem" } }}
                        >
                            {firstFuelLabel} vs {secondFuelLabel.toLowerCase()}
                        </Typography>
                    </Box>

                    <Button
                        variant="text"
                        size="small"
                        onClick={() => handleGoTo(2)}
                        sx={{
                            color: "#0d5c58",
                            textTransform: "none",
                            fontWeight: "bold"
                        }}
                    >
                        Edit
                    </Button>
                </Box>

                {/* Driving profile group */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        py: 0.75,
                        borderBottom: "1px solid rgba(27, 67, 50, 0.18)"
                    }}
                >
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" sx={{ color: "#37474f", display: "block" }}>
                            Province / territory
                        </Typography>

                        <Typography fontWeight="bold" sx={{ color: "#0f2f2e" }}>
                            {provinceName}
                        </Typography>

                        <Typography
                            variant="caption"
                            sx={{ color: "#37474f", display: "block", mt: 1.25 }}
                        >
                            Ownership period
                        </Typography>

                        <Typography fontWeight="bold" sx={{ color: "#0f2f2e" }}>
                            {formData.ownershipYears} years
                        </Typography>

                        <Typography
                            variant="caption"
                            sx={{ color: "#37474f", display: "block", mt: 1.25 }}
                        >
                            Annual driving
                        </Typography>

                        <Typography fontWeight="bold" sx={{ color: "#0f2f2e" }}>
                        {Number(formData.annualKm).toLocaleString("en-CA")} km
                        </Typography>

                        <Typography
                            variant="caption"
                            sx={{ color: "#37474f", display: "block", mt: 1.25 }}
                        >
                            Highway driving
                        </Typography>

                        <Typography fontWeight="bold" sx={{ color: "#0f2f2e" }}>
                        {formData.highwayPct}%
                        </Typography>
                    </Box>

                    <Button
                        variant="text"
                        size="small"
                        onClick={() => handleGoTo(3)}
                        sx={{
                            color: "#0d5c58",
                            textTransform: "none",
                            fontWeight: "bold",
                            alignSelf: "center"
                        }}
                    >
                        Edit
                    </Button>
                </Box>

                {/* Energy prices group */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        py: 0.75
                    }}
                >
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" sx={{ color: "#37474f", display: "block" }}>
                            Electricity rate
                        </Typography>

                        <Typography fontWeight="bold" sx={{ color: "#0f2f2e" }}>
                        {formData.electricityRate} cents/kWh
                        </Typography>

                        <Typography
                            variant="caption"
                            sx={{ color: "#37474f", display: "block", mt: 1.25 }}
                        >
                            Gasoline price
                        </Typography>

                        <Typography fontWeight="bold" sx={{ color: "#0f2f2e" }}>
                        ${Number(formData.gasPrice).toFixed(3)} / L
                        </Typography>
                    </Box>

                    <Button
                        variant="text"
                        size="small"
                        onClick={() => handleGoTo(4)}
                        sx={{
                            color: "#0d5c58",
                            textTransform: "none",
                            fontWeight: "bold",
                            alignSelf: "center"
                        }}
                    >
                        Edit
                    </Button>
                </Box>
            </Box>

            <Box sx={{   display: "flex", flexDirection: "column", gap: 2, width: "100%", mx: "auto", mb: 2 }}>
                <Button
                    variant="text"
                    onClick={onEdit}
                    sx={{
                        width: "100%",
                        color: "#177574",
                        justifyContent: "flex-start",
                        textTransform: "none",
                        fontWeight: "bold",
                        px: 1,
                        py: 1,
                        boxShadow: "none",
                        "&:hover": {
                            bgcolor: "transparent",
                            textDecoration: "underline"
                        }
                    }}
                >
                    ← Edit comparison inputs
                </Button>

                <Button
                    variant="contained"
                    onClick={onShowResults}
                    sx={{
                        width: "100%",
                        bgcolor: "#9fcddb",
                        color: "#1b4332",
                        py: 1.5,
                        px: 2,
                        borderRadius: 2,
                        justifyContent: "space-between",
                        textTransform: "none",
                        fontWeight: "bold",
                        boxShadow: "none",
                        "&:hover": {
                            bgcolor: "#8abdc9",
                            boxShadow: "none"
                        }
                    }}
                >
                    Comparison charts: See your results
                    <span>→</span>
                </Button>

                <Button
                    component={Link}
                    href="/learn"
                    variant="contained"
                    sx={{
                        width: "100%",
                        bgcolor: "#177574",
                        color: "white",
                        py: 1.5,
                        px: 2,
                        borderRadius: 2,
                        justifyContent: "space-between",
                        textTransform: "none",
                        fontWeight: "bold",
                        boxShadow: "none",
                        "&:hover": {
                            bgcolor: "#125c5b",
                            boxShadow: "none"
                        }
                    }}
                >
                    Explore the EV costs guide
                    <span>→</span>
                </Button>
            </Box>
        </Box>
    );
}