"use client";

import Link from "next/link";
import { ArrowForward as ArrowForwardIcon } from "@mui/icons-material";
import {
    Box,
    Button,
    Card,
    CardContent,
    Container,
    Stack,
    Typography,
} from "@mui/material";
import Image from "next/image";
import { useState } from "react";

import ChatbotLauncher from "../components/features/chatbot/ChatbotLauncher";
import ChatbotPanel from "../components/features/chatbot/ChatbotPanel";

export default function Home() {
    const [chatOpen, setChatOpen] = useState(false);

    return (
        <Container
            maxWidth='lg'
            sx={{
                pt: 0,
                pb: 10,
                bgcolor: "#edf5f8",
            }}>
            {/* Hero Section */}
            <Box
                sx={{
                    backgroundImage:
                        'url("/backgrounds/home header.png")',
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",

                    minHeight: {
                        xs: 310,
                        md: 300,
                    },

                    mb: 3,
                    display: "flex",
                    alignItems: "center",

                    mx: {
                        xs: -2,
                        md: -3,
                    },

                    px: {
                        xs: 3,
                        md: 7,
                    },

                    py: {
                        xs: 4,
                        md: 5,
                    },
                }}>
                <Box
                    sx={{
                        bgcolor: "#1b4332",
                        color: "white",
                        borderRadius: 4,

                        p: {
                            xs: 2.5,
                            md: 5,
                        },

                        maxWidth: {
                            xs: 330,
                            md: 480,
                        },

                        mx: {
                            xs: "auto",
                            md: 0,
                        },
                    }}>
                    <Typography
                        variant='h3'
                        component='h1'
                        sx={{
                            fontWeight: "bold",
                            mb: 2,

                            fontSize: {
                                xs: "1.65rem",
                                md: "2.75rem",
                            },
                        }}>
                        Your journey to driving electric.
                    </Typography>

                    <Typography
                        variant='body1'
                        sx={{
                            mb: {
                                xs: 1,
                                md: 4,
                            },

                            fontSize: {
                                xs: "0.9rem",
                                md: "1.1rem",
                            },

                            maxWidth: 450,
                            opacity: 0.9,
                        }}>
                        An open, community-centred{" "}
                        <strong>learning hub</strong> for
                        informed choices about ZEVs and EV
                        charging.
                    </Typography>
                </Box>
            </Box>

            {/* One step at a time Section */}
            <Typography
                variant='h5'
                fontWeight='bold'
                sx={{
                    mb: 3,
                    color: "#1b4332",
                }}>
                <strong>One step at a time</strong>
            </Typography>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "repeat(3, 1fr)",
                    },
                    gap: 3,
                    mb: 6,
                }}>
                {/* ZEVs 101 */}
                <Card
                    variant='outlined'
                    sx={{
                        borderRadius: 4,
                        display: "flex",
                        overflow: "hidden",
                        borderColor: "#d6dde2",
                        bgcolor: "#fbfbfb",
                        position: "relative",
                    }}>
                    <Box
                        sx={{
                            position: "absolute",
                            top: 10,
                            left: 10,
                            bgcolor: "#9fcddb",
                            color: "#1b4332",
                            fontWeight: "bold",
                            fontSize: "0.8rem",
                            px: 1,
                            py: 0.5,
                            borderRadius: 1,
                            zIndex: 1,
                        }}>
                        01
                    </Box>

                    <Box
                        sx={{
                            width: 120,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}>
                        <Image
                            src='/vectors/ZEVs101.svg'
                            alt='ZEVs 101 illustration'
                            width={105}
                            height={105}
                            style={{
                                objectFit: "contain",
                            }}
                        />
                    </Box>

                    <CardContent
                        sx={{
                            flexGrow: 1,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                        }}>
                        <Box>
                            <Typography
                                variant='h6'
                                fontWeight='bold'
                                sx={{
                                    mb: 1,
                                    color: "#1b4332",
                                }}>
                                <strong>ZEVs 101</strong>
                            </Typography>

                            <Typography
                                variant='body2'
                                sx={{
                                    mb: 3,
                                    color: "#1b4332",
                                }}>
                                What actually is an EV?
                                <br />
                                Learn the types and{" "}
                                <strong>
                                    whether one could work
                                    for you.
                                </strong>
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href='/zevs-101'
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                p: 0,
                                justifyContent:
                                    "space-between",
                                color: "#177574",
                                textTransform: "none",
                                fontWeight: "bold",

                                "&:hover": {
                                    bgcolor: "transparent",
                                    textDecoration:
                                        "underline",
                                },
                            }}>
                            Explore ZEVs 101
                        </Button>
                    </CardContent>
                </Card>

                {/* Charging Basics */}
                <Card
                    variant='outlined'
                    sx={{
                        borderRadius: 4,
                        display: "flex",
                        overflow: "hidden",
                        borderColor: "#d6dde2",
                        bgcolor: "#fbfbfb",
                        position: "relative",
                    }}>
                    <Box
                        sx={{
                            position: "absolute",
                            top: 10,
                            left: 10,
                            bgcolor: "#177574",
                            color: "white",
                            fontWeight: "bold",
                            fontSize: "0.8rem",
                            px: 1,
                            py: 0.5,
                            borderRadius: 1,
                            zIndex: 1,
                        }}>
                        02
                    </Box>

                    <Box
                        sx={{
                            width: 120,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}>
                        <Image
                            src='/vectors/chargingBasics2.svg'
                            alt='Charging Basics illustration'
                            width={105}
                            height={105}
                            style={{
                                objectFit: "contain",
                            }}
                        />
                    </Box>

                    <CardContent
                        sx={{
                            flexGrow: 1,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                        }}>
                        <Box>
                            <Typography
                                variant='h6'
                                fontWeight='bold'
                                sx={{
                                    mb: 1,
                                    color: "#1b4332",
                                }}>
                                <strong>
                                    Charging Basics
                                </strong>
                            </Typography>

                            <Typography
                                variant='body2'
                                sx={{
                                    mb: 3,
                                    color: "#1b4332",
                                }}>
                                Where do I plug it in?{" "}
                                <strong>
                                    Charging levels,
                                    connectors
                                </strong>{" "}
                                and public stations, in
                                plain language.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href='/charging-basics'
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                p: 0,
                                justifyContent:
                                    "space-between",
                                color: "#177574",
                                textTransform: "none",
                                fontWeight: "bold",

                                "&:hover": {
                                    bgcolor: "transparent",
                                    textDecoration:
                                        "underline",
                                },
                            }}>
                            Explore Charging Basics
                        </Button>
                    </CardContent>
                </Card>

                {/* Cost Calculator */}
                <Card
                    variant='outlined'
                    sx={{
                        borderRadius: 4,
                        display: "flex",
                        overflow: "hidden",
                        borderColor: "#d6dde2",
                        bgcolor: "#fbfbfb",
                        position: "relative",
                    }}>
                    <Box
                        sx={{
                            position: "absolute",
                            top: 10,
                            left: 10,
                            bgcolor: "#1b4332",
                            color: "white",
                            fontWeight: "bold",
                            fontSize: "0.8rem",
                            px: 1,
                            py: 0.5,
                            borderRadius: 1,
                            zIndex: 1,
                        }}>
                        03
                    </Box>

                    <Box
                        sx={{
                            width: 120,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}>
                        <Image
                            src='/vectors/costCalc.svg'
                            alt='Cost Calculator illustration'
                            width={105}
                            height={105}
                            style={{
                                objectFit: "contain",
                            }}
                        />
                    </Box>

                    <CardContent
                        sx={{
                            flexGrow: 1,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                        }}>
                        <Box>
                            <Typography
                                variant='h6'
                                fontWeight='bold'
                                sx={{
                                    mb: 1,
                                    color: "#1b4332",
                                }}>
                                <strong>
                                    Cost Calculator
                                </strong>
                            </Typography>

                            <Typography
                                variant='body2'
                                sx={{
                                    mb: 3,
                                    color: "#1b4332",
                                }}>
                                <strong>
                                    Compare vehicle types,
                                </strong>{" "}
                                your driving profile, and
                                energy prices.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href='/cost-calculator'
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                p: 0,
                                justifyContent:
                                    "space-between",
                                color: "#177574",
                                textTransform: "none",
                                fontWeight: "bold",

                                "&:hover": {
                                    bgcolor: "transparent",
                                    textDecoration:
                                        "underline",
                                },
                            }}>
                            Explore Cost Calculator
                        </Button>
                    </CardContent>
                </Card>
            </Box>

            {/* Bottom Section */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "1fr 1fr",
                    },
                    gap: 3,
                }}>
                {/* Keep Exploring */}
                <Box
                    sx={{
                        bgcolor: "#9fcddb",
                        borderRadius: 4,
                        p: {
                            xs: 3,
                            md: 4,
                        },
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                    }}>
                    <Typography
                        variant='h6'
                        fontWeight='bold'
                        sx={{
                            color: "#1b4332",
                            mb: 3,
                        }}>
                        <strong>Keep exploring</strong>
                    </Typography>

                    <Stack spacing={2}>
                        <Button
                            component={Link}
                            href='/myths-rumors'
                            sx={{
                                bgcolor: "white",
                                color: "#1b4332",
                                py: 1.5,
                                px: 2,
                                borderRadius: 2,
                                justifyContent:
                                    "space-between",
                                textTransform: "none",
                                fontWeight: "medium",
                                boxShadow:
                                    "0 2px 4px rgba(0,0,0,0.05)",

                                "&:hover": {
                                    bgcolor: "#f5f5f5",
                                },
                            }}>
                            Myths & Rumors
                        </Button>

                        <Button
                            component={Link}
                            href='/events'
                            sx={{
                                bgcolor: "white",
                                color: "#1b4332",
                                py: 1.5,
                                px: 2,
                                borderRadius: 2,
                                justifyContent:
                                    "space-between",
                                textTransform: "none",
                                fontWeight: "medium",
                                boxShadow:
                                    "0 2px 4px rgba(0,0,0,0.05)",

                                "&:hover": {
                                    bgcolor: "#f5f5f5",
                                },
                            }}>
                            Events
                        </Button>
                    </Stack>
                </Box>

                {/* Jules Section */}
                <Box
                    sx={{
                        bgcolor: "#1b4332",
                        borderRadius: 4,
                        p: {
                            xs: 3,
                            md: 4,
                        },
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        position: "relative",
                        overflow: "hidden",
                    }}>
                    <Typography
                        variant='h6'
                        fontWeight='bold'
                        sx={{
                            color: "white",
                            mb: 2,
                        }}>
                        <strong>
                            Hi, I'm Jules! Got EV questions?
                        </strong>
                    </Typography>

                    <Typography
                        variant='body2'
                        sx={{
                            color: "white",
                            mb: 4,
                            opacity: 0.9,
                        }}>
                        Ask me anything, like how far an EV
                        goes <strong>in winter.</strong>
                    </Typography>

                    <Button
                        variant='contained'
                        onClick={() => setChatOpen(true)}
                        sx={{
                            bgcolor: "#177574",
                            color: "white",
                            fontWeight: "bold",
                            py: 1.5,
                            borderRadius: 2,
                            textTransform: "none",
                            boxShadow: "none",

                            width: {
                                xs: "70%",
                                md: "55%",
                            },

                            "&:hover": {
                                bgcolor: "#8abdc9",
                                boxShadow: "none",
                            },
                        }}>
                        <strong>Chat with Jules</strong>
                    </Button>
                </Box>
            </Box>

            <ChatbotLauncher />

            {chatOpen && (
                <ChatbotPanel
                    onClose={() => setChatOpen(false)}
                />
            )}
        </Container>
    );
}
