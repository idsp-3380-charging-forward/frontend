"use client";

import CalculateOutlinedIcon from "@mui/icons-material/CalculateOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";

import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

import Navigation from "./Navigation";

export default function Header() {
    const [isNavOpen, setIsNavOpen] = useState(false);
    const pathname = usePathname();

    return (
        <>
            <AppBar
                position="static"
                elevation={0}
                sx={{
                    bgcolor: "#1b4332",
                    p: {
                        xs: 1.5,
                        md: 2,
                    },
                }}>
                <Toolbar
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        minHeight: "auto !important",
                        p: "0 !important",
                        width: "100%",
                    }}>
                    {/* Logo */}
                    <Typography
                        component={Link}
                        href="/"
                        sx={{
                            textDecoration: "none",
                            color: "white",

                            fontSize: {
                                xs: "1rem",
                                md: "2rem",
                            },

                            fontWeight: 400,
                            display: "flex",
                            alignItems: "center",
                            whiteSpace: "nowrap",
                        }}>
                        Charging Forward ›
                    </Typography>

                    {/* Desktop Navigation */}
                    <Box
                        sx={{
                            display: {
                                xs: "none",
                                md: "flex",
                            },

                            alignItems: "center",
                            gap: 4,
                        }}>
                        {/* Home */}
                        <Button
                            component={Link}
                            href="/"
                            startIcon={<HomeOutlinedIcon />}
                            sx={{
                                color: pathname === "/" ? "#9fcddb" : "white",

                                textTransform: "none",
                                fontSize: "1rem",
                                minWidth: 0,
                                px: 0,

                                "& .MuiButton-startIcon": {
                                    color:
                                        pathname === "/" ? "#9fcddb" : "white",
                                },

                                "&:hover": {
                                    bgcolor: "transparent",
                                    color: "#9fcddb",
                                },
                            }}>
                            Home
                        </Button>

                        {/* Learn */}
                        <Button
                            component={Link}
                            href="/learn"
                            startIcon={<MenuBookOutlinedIcon />}
                            sx={{
                                color:
                                    (
                                        pathname.startsWith("/learn") ||
                                        pathname.startsWith("/zevs-101") ||
                                        pathname.startsWith("/charging-basics")
                                    ) ?
                                        "#9fcddb"
                                    :   "white",

                                textTransform: "none",
                                fontSize: "1rem",
                                minWidth: 0,
                                px: 0,

                                "& .MuiButton-startIcon": {
                                    color:
                                        (
                                            pathname.startsWith("/learn") ||
                                            pathname.startsWith("/zevs-101") ||
                                            pathname.startsWith(
                                                "/charging-basics",
                                            )
                                        ) ?
                                            "#9fcddb"
                                        :   "white",
                                },

                                "&:hover": {
                                    bgcolor: "transparent",
                                    color: "#9fcddb",
                                },
                            }}>
                            Learn
                        </Button>

                        {/* Events */}
                        <Button
                            component={Link}
                            href="/events"
                            startIcon={<CalendarMonthOutlinedIcon />}
                            sx={{
                                color:
                                    pathname.startsWith("/events") ? "#9fcddb"
                                    :   "white",

                                textTransform: "none",
                                fontSize: "1rem",
                                minWidth: 0,
                                px: 0,

                                "& .MuiButton-startIcon": {
                                    color:
                                        pathname.startsWith("/events") ?
                                            "#9fcddb"
                                        :   "white",
                                },

                                "&:hover": {
                                    bgcolor: "transparent",
                                    color: "#9fcddb",
                                },
                            }}>
                            Events
                        </Button>

                        {/* Myths & Rumors */}
                        <Button
                            component={Link}
                            href="/myths-rumors"
                            startIcon={<HelpOutlineOutlinedIcon />}
                            sx={{
                                color:
                                    pathname.startsWith("/myths-rumors") ?
                                        "#9fcddb"
                                    :   "white",

                                textTransform: "none",
                                fontSize: "1rem",
                                minWidth: 0,
                                px: 0,

                                "& .MuiButton-startIcon": {
                                    color:
                                        pathname.startsWith("/myths-rumors") ?
                                            "#9fcddb"
                                        :   "white",
                                },

                                "&:hover": {
                                    bgcolor: "transparent",
                                    color: "#9fcddb",
                                },
                            }}>
                            Myths & Rumors
                        </Button>

                        {/* Cost Calculator */}
                        <Button
                            component={Link}
                            href="/cost-calculator"
                            startIcon={<CalculateOutlinedIcon />}
                            sx={{
                                bgcolor: "#177574",
                                color: "white",
                                textTransform: "none",
                                borderRadius: 2,
                                px: 2.5,
                                py: 1,
                                fontSize: "1rem",

                                "&:hover": {
                                    bgcolor: "#125c5b",
                                },
                            }}>
                            Cost Calculator
                        </Button>
                    </Box>

                    {/* Mobile Menu */}
                    <Box
                        sx={{
                            display: {
                                xs: "flex",
                                md: "none",
                            },
                        }}>
                        <Button
                            onClick={() => setIsNavOpen(true)}
                            sx={{
                                bgcolor: "#9fcddb",
                                color: "#1b4332",
                                borderRadius: 2,
                                minWidth: 48,

                                "&:hover": {
                                    bgcolor: "#8abdc9",
                                },
                            }}>
                            <MenuIcon />
                        </Button>
                    </Box>
                </Toolbar>
            </AppBar>

            <Navigation
                open={isNavOpen}
                onClose={() => setIsNavOpen(false)}
            />
        </>
    );
}
