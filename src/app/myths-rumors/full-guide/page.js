"use client";

import {
    Box,
    Breadcrumbs,
    Container,
    Stack,
    Typography
} from '@mui/material';
import Link from 'next/link';
import ChatbotLauncher from '../../../components/features/chatbot/ChatbotLauncher';
import Image from "next/image";

export default function CostsGuideFullGuidePage() {
    return (
        <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 6 }, pb: 4, bgcolor: "#dfeef3", flex: 1 }}>
            {/* Breadcrumbs */}
            <Breadcrumbs separator="/" aria-label="breadcrumb" sx={{ mb: 3, '& .MuiBreadcrumbs-separator': { color: '#177574' } }}>
                <Link href="/" style={{ color: '#177574', textDecoration: 'none', fontWeight: '500' }}>
                    Home
                </Link>
                <Link href="/myths-rumors" style={{ color: '#177574', textDecoration: 'none', fontWeight: '500' }}>
                    Myths & Rumors
                </Link>
                <Typography color="text.primary" sx={{ fontWeight: 'bold', color: '#1b4332' }}>
                    Full guide
                </Typography>
            </Breadcrumbs>

            {/* Header Section */}
            <Box sx={{ mb: 4 }}>

            {/* Image + title */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 2,
                    mb: 3,
                    maxWidth: 820,
                    mx: "auto"
                }}
            >
                <Image
                    src="/vectors/in-depthInfo.svg"
                    alt="ZEV guide"
                    width={150}
                    height={150}
                    style={{
                        objectFit: "contain",
                        marginTop: "8px",
                        position: "relative",
                        marginLeft: "-45px",
                        left: "-85px",
                        top: "30px"
                    }}
                />

                <Box
                    sx={{
                        position: "relative",
                        top: 75,
                        left: -83
                    }}
                >
                    <Typography
                        variant="h3"
                        component="h1"
                        sx={{
                            fontWeight: "bold",
                            mb: 1.5,
                            color: "#1b4332",
                            fontSize: { xs: "2rem", md: "2.75rem" },
                        }}
                    >
                        A closer look at EV costs
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{
                            fontSize: "1.1rem",
                            color: "text.secondary",
                            color: "#1b4332"
                        }}
                    >
                        All the detail, in <strong>one place.</strong> Read in order or find the topic you need.
                    </Typography>
                </Box>
            </Box>

            {/* In this guide */}
            <Box
                sx={{
                    bgcolor: "#9fcddb",
                    borderRadius: 4,
                    p: 3,
                    mt: 8,
                    mb: 6,
                    maxWidth: 770,
                    mx: "auto",
                }}
            >
                <Typography
                    variant="subtitle1"
                    fontWeight="bold"
                    sx={{
                        color: "#1b4332",
                        mb: 2
                    }}
                >
                    <strong>In this guide</strong>
                </Typography>

                <Stack spacing={1}>
                    <Typography
                        variant="body2"
                        component="a"
                        href="#panel1"
                        sx={{
                            color: "#1b4332",
                            textDecoration: "none",
                            fontWeight: "500",
                            "&:hover": { textDecoration: "underline" }
                        }}
                    >
                        <strong>01 Are EVs too expensive?</strong>
                    </Typography>
                </Stack>
            </Box>

            </Box>

            {/* Full guide sections */}
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    mb: 6,
                    maxWidth: 820,
                    mx: 'auto'
                }}
            >
                {/* 01 */}
                <Box
                    id="panel1"
                    sx={{
                        bgcolor: '#fbfbfb',
                        borderRadius: 3,
                        p: 3
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>01 / Are EVs too expensive?</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        EVs cost less than most people think.
                        <br />
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332' }}>
                        The sticker price on an EV can look high, but that’s only part of the story. Once you factor in what you actually spend over time, EVs often come out ahead. Electricity costs a fraction of what gasoline does. Charging an EV in Canada works out to roughly the same as paying about 40 cents per litre for gas. Most Canadian EV drivers save around $3,000 a year in fuel alone just by going electric. Maintenance is also much cheaper: <strong>no oil changes,</strong> fewer brake jobs (EVs use regenerative braking, so brake pads last much longer), and far fewer moving parts to wear out or break. The upfront price gap between EVs and gas vehicles is also shrinking every year.
                    </Typography>
                </Box>
            </Box>

            <ChatbotLauncher />
        </Container>
    );
}