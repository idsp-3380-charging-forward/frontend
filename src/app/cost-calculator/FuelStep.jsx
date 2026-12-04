"use client";

import {
    Box,
    Button,
    FormControl,
    MenuItem,
    Paper,
    Select,
    Typography,
} from "@mui/material";
import { FUEL_OPTIONS } from "./calculatorData";

export default function FuelStep({ formData, onChange, onNext }) {
    const handleFirstFuelChange = (e) => {
        const newFuel = e.target.value;
        if (newFuel === formData.secondFuel) {
            onChange("secondFuel", formData.firstFuel);
        }
        onChange("firstFuel", newFuel);
    };

    const handleSecondFuelChange = (e) => {
        const newFuel = e.target.value;
        if (newFuel === formData.firstFuel) {
            onChange("firstFuel", formData.secondFuel);
        }
        onChange("secondFuel", newFuel);
    };

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: '#1b4332' }}>
                <strong>Compare fuel types</strong>
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, color: '#1b4332' }}>
                Select the <strong>two fuel types</strong> you want to compare.
            </Typography>

            <Paper elevation={0} sx={{ border: "none", color: '#1b4332', p: 3, mb: 3, borderRadius: 2, }}>
                <Typography fontWeight="bold" sx={{ mb: 2.5 }}>
                    <strong>Compare fuel types</strong>
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        alignItems: { xs: "flex-start", md: "center" },
                        gap: 3,
                        mt: 2,
                    }}>
                    <Box sx={{ flex: 1, width: "100%" }}>
                        <Typography
                            variant="body2"
                            sx={{ mb: 1 }}>
                            First fuel type
                        </Typography>
                        <FormControl
                            fullWidth
                            sx={{
                                maxWidth: 520
                            }}
                        >
                            <Select
                                value={formData.firstFuel}
                                onChange={handleFirstFuelChange}
                                sx={{
                                    bgcolor: "transparent",
                                    color: "#1b4332",
                                    "& .MuiOutlinedInput-notchedOutline": {
                                        border: "none"
                                    },
                                    "&:hover .MuiOutlinedInput-notchedOutline": {
                                        border: "none"
                                    },
                                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                        border: "none"
                                    },
                                    "& .MuiSelect-select": {
                                        py: 1,
                                        px: 1.5
                                    },
                                    "& .MuiSvgIcon-root": {
                                        color: "#177574"
                                    }
                                }}
                            >
                                {FUEL_OPTIONS.map((option) => (
                                    <MenuItem
                                        key={option.value}
                                        value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Box>

                    <Typography
                        variant="caption"
                        color="#177574"
                        sx={{
                            fontWeight: "bold",
                            alignSelf: { md: "flex-end" },
                            pb: { md: 1 },
                        }}>
                        versus
                    </Typography>

                    <Box sx={{ flex: 1, width: "100%" }}>
                        <Typography
                            variant="body2"
                            sx={{ mb: 1 }}>
                            Compare with
                        </Typography>
                        <FormControl
                            fullWidth
                            sx={{
                                maxWidth: 520
                            }}
                        >
                            <Select
                                value={formData.secondFuel}
                                onChange={handleSecondFuelChange}
                                sx={{
                                    bgcolor: "transparent",
                                    color: "#1b4332",
                                    "& .MuiOutlinedInput-notchedOutline": {
                                        border: "none"
                                    },
                                    "&:hover .MuiOutlinedInput-notchedOutline": {
                                        border: "none"
                                    },
                                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                        border: "none"
                                    },
                                    "& .MuiSelect-select": {
                                        py: 1,
                                        px: 1.5
                                    },
                                    "& .MuiSvgIcon-root": {
                                        color: "#177574"
                                    }
                                }}
                            >
                                {FUEL_OPTIONS.map((option) => (
                                    <MenuItem
                                        key={option.value}
                                        value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Box>
                </Box>
            </Paper>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row-reverse" },
                    alignItems: "center",
                    justifyContent: "space-between",
                }}>
                <Button
                    variant="contained"
                    onClick={onNext}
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
                    Continue: Your driving profile
                    <span>→</span>
                </Button>
            </Box>
        </Box>
    );
}
