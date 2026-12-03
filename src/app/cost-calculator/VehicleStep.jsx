"use client";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Box, Button, FormControlLabel, Paper, Radio, RadioGroup, Typography } from "@mui/material";
import { VEHICLES_DATA } from "./calculatorData";

export default function VehicleStep({ formData, onChange, onNext }) {
    const selectedVehicle = VEHICLES_DATA.find((item) => item.id === formData.vehicle);

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: '#1b4332' }}>
                <strong>Choose your vehicle</strong>
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, color: '#1b4332' }}>
                Choose a category to <strong>begin your cost</strong> comparison.
            </Typography>

            <Paper elevation={0} sx={{ bgcolor: "white", p: 2, mb: 3, borderRadius: 2, maxWidth: 520, color: '#1b4332' }}>
                <Typography fontWeight="bold" gutterBottom>
                    <strong>Choose a vehicle category</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Choose the category you want to compare.
                </Typography>

                <RadioGroup
                    value={formData.vehicle}
                    onChange={(e) => onChange("vehicle", e.target.value)}
                >
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, maxWidth: 520 }}>
                        {VEHICLES_DATA.map((option) => {
                            const isSelected = option.id === formData.vehicle;
                            return (
                                <Box
                                    key={option.id}
                                    sx={{
                                        border: "none",
                                        borderRadius: 1.5,
                                        px: 1.5,
                                        py: 0.75,
                                        bgcolor: isSelected ? "#9fcddb" : "white",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                    }}
                                >
                                    <FormControlLabel
                                        value={option.id}
                                        control={
                                            <Radio
                                                sx={{
                                                    color: "#177574",
                                                    "&.Mui-checked": { color: "#177574" },
                                                }}
                                            />
                                        }
                                        label={
                                            <Typography fontWeight={isSelected ? "bold" : "normal"}>
                                                {option.label}
                                            </Typography>
                                        }
                                        sx={{ flex: 1, m: 0 }}
                                    />
                                    {isSelected && (
                                        <CheckCircleIcon sx={{ color: "#177574", fontSize: 20, mr: 0.5 }} />
                                    )}
                                </Box>
                            );
                        })}
                    </Box>
                </RadioGroup>
            </Paper>

            <Typography
                variant="body2"
                sx={{
                    color: "#1b4332",
                    mb: 3
                }}
            >
                Selected: {selectedVehicle ? selectedVehicle.label : "Compact sedan"}
            </Typography>

            <Box>
                <Button
                    variant="contained"
                    onClick={onNext}
                    fullWidth
                    sx={{
                        bgcolor: "#9fcddb",
                        color: "#1b4332",
                        "&:hover": {
                            bgcolor: "#8abdc9"
                        },
                        py: 1.5,
                        px: 2,
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: "bold",
                        boxShadow: "none",
                        justifyContent: "space-between"
                    }}
                >
                    Continue: Compare fuel types
                    <span>→</span>
                </Button>

                <Typography
                    variant="caption"
                    sx={{
                        display: "block",
                        mt: 2.5,
                        color: "#1b4332"
                    }}
                >
                    You can go back to review any step.
                </Typography>
            </Box>
        </Box>
    );
}