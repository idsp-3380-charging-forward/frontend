"use client";

import {
    ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';
import { Box, Breadcrumbs, Button, Card, CardContent, Container, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import ChatbotLauncher from '../../components/features/chatbot/ChatbotLauncher';

export default function LearnPage() {
    return (
        <>
            {/* Hero */}
            <Box
                sx={{
                    backgroundImage: 'url("/backgrounds/courses header.png")',
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    minHeight: { xs: 280, md: 360 },
                    display: "flex",
                    alignItems: "center"
                }}
            >
                <Container maxWidth="lg">
                    <Box sx={{ maxWidth: 600 }}>
                        <Typography
                            variant="h3"
                            component="h1"
                            sx={{
                                fontWeight: "bold",
                                color: "#1b4332",
                                fontSize: { xs: "2rem", md: "2.75rem" },
                                mb: 5
                            }}
                        >
                            Get confident about going electric.
                        </Typography>

                        <Typography
                            variant="h6"
                            sx={{
                                color: "#1b4332",
                                maxWidth: 520
                            }}
                        >
                            Follow the steps below, or choose a topic that{" "} <strong>answers your question.</strong>
                        </Typography>
                    </Box>
                </Container>
            </Box>

            <Box
                sx={{
                    bgcolor: "#dfeef3",
                    width: "100%"
                }}
            >
                <Container
                    maxWidth="lg"
                    sx={{
                    pt: { xs: 4, md: 6 },
                    pb: 10
                    }}
                >

            {/* Breadcrumbs */}
            <Breadcrumbs
                separator="/"
                aria-label="breadcrumb"
                sx={{
                    mb: 3,
                    '& .MuiBreadcrumbs-separator': {
                        color: '#177574'
                    }
                }}
            >
                <Link
                    href="/"
                    style={{
                        color: '#177574',
                        textDecoration: 'none',
                        fontWeight: '500'
                    }}
                >
                    Home
                </Link>

                <Link
                    href="/learn"
                    style={{
                        color: '#177574',
                        textDecoration: 'none',
                        fontWeight: '500'
                    }}
                >
                    Learn
                </Link>

                <Typography
                    sx={{
                        fontWeight: 'bold',
                        color: '#1b4332'
                    }}
                >
                    Course Overview
                </Typography>
            </Breadcrumbs>

            {/* Course Overview */}
            <Box sx={{ mb: 4 }}>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 3,
                        mb: 3
                    }}
                >
                    <Box
                        component="img"
                        src="/vectors/ZEVs101.svg"
                        alt="Course Overview"
                        sx={{
                            width: 90,
                            height: "auto"
                        }}
                    />

                    <Box>
                        <Typography
                            variant="h3"
                            sx={{
                                fontWeight: "bold",
                                color: "#1b4332",
                                fontSize: { xs: "2rem", md: "2.5rem" },
                                mb: 1
                            }}
                        >
                            Course Overview
                        </Typography>

                        <Typography
                            variant="body1"
                            sx={{ color: "#1b4332" }}
                        >
                            There’s a lot of confusion about{" "}
                            <strong>electric vehicles</strong> (EVs). This course helps you sort fact from fiction.
                        </Typography>
                    </Box>
                </Box>

                <Typography
                    variant="body1"
                    sx={{
                        color: "#1b4332",
                        mb: 3,
                        ml: { md: 12 }
                        }}
                    >
                        You’ll explore <strong>six key topics</strong> where myths are common. Each topic includes two to four myths and a short quiz.
                    </Typography>

                <Box
                    sx={{
                        bgcolor: "white",
                        borderRadius: 4,
                        p: 3,
                        ml: { md: 12 },
                        maxWidth: 850,
                        mb: 3
                    }}
                >
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        sx={{ color: "#1b4332", mb: 2 }}
                    >
                        Course includes
                    </Typography>

                    <Stack spacing={1.5}>
                        <Typography>
                            • 6 topics
                        </Typography>
                        <Typography>
                            • 21 myths
                        </Typography>
                        <Typography>
                            • Short quizzes
                        </Typography>
                        <Typography sx={{ color: "#177574" }}>
                            • Evidence-based sources
                        </Typography>
                    </Stack>
                </Box>

                <Button
                    component={Link}
                    href="/learn/course-topics"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                        ml: { md: 12 },
                        bgcolor: "#177574",
                        color: "white",
                        px: 3,
                        py: 1.5,
                        minWidth: 340,
                        justifyContent: "space-between",
                        textTransform: "none",
                        "&:hover": {
                            bgcolor: "#125c5b"
                        }
                    }}
                >
                    View Course Topics
                </Button>
            </Box>

            <ChatbotLauncher />
        </Container>
        </Box>
        </>
    );
}