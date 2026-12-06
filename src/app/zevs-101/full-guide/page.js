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

export default function ZevsFullGuidePage() {
    return (
        <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 6 }, pb: 10, bgcolor: "#dfeef3" }}>
            {/* Breadcrumbs */}
            <Breadcrumbs separator="/" aria-label="breadcrumb" sx={{ mb: 3, '& .MuiBreadcrumbs-separator': { color: '#177574' } }}>
                <Link href="/" style={{ color: '#177574', textDecoration: 'none', fontWeight: '500' }}>
                    Home
                </Link>
                <Link href="/learn" style={{ color: '#177574', textDecoration: 'none', fontWeight: '500' }}>
                    Learn
                </Link>
                <Link href="/zevs-101" style={{ color: '#177574', textDecoration: 'none', fontWeight: '500' }}>
                    ZEVs 101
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
                        Your guide to ZEVs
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
                    mt: 14,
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

                <Typography
                    variant="body2"
                    sx={{
                        color: "#1b4332",
                        position: "relative",
                        top: -17,
                        mb: 2
                    }}
                >
                    Click on a topic to jump to it.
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
                        <strong>01 What&apos;s a ZEV?</strong>
                    </Typography>

                    <Typography
                        variant="body2"
                        component="a"
                        href="#panel2"
                        sx={{
                            color: "#1b4332",
                            textDecoration: "none",
                            fontWeight: "500",
                            "&:hover": { textDecoration: "underline" }
                        }}
                    >
                        <strong>02 How do EVs work?</strong>
                    </Typography>

                    <Typography
                        variant="body2"
                        component="a"
                        href="#panel3"
                        sx={{
                            color: "#1b4332",
                            textDecoration: "none",
                            fontWeight: "500",
                            "&:hover": { textDecoration: "underline" }
                        }}
                    >
                        <strong>03 Why choose electric?</strong>
                    </Typography>

                    <Typography
                        variant="body2"
                        component="a"
                        href="#panel4"
                        sx={{
                            color: "#1b4332",
                            textDecoration: "none",
                            fontWeight: "500",
                            "&:hover": { textDecoration: "underline" }
                        }}
                    >
                        <strong>04 Maintenance</strong>
                    </Typography>

                    <Typography
                        variant="body2"
                        component="a"
                        href="#panel5"
                        sx={{
                            color: "#1b4332",
                            textDecoration: "none",
                            fontWeight: "500",
                            "&:hover": { textDecoration: "underline" }
                        }}
                    >
                        <strong>05 Can I charge at home?</strong>
                    </Typography>

                    <Typography
                        variant="body2"
                        component="a"
                        href="#panel6"
                        sx={{
                            color: "#1b4332",
                            textDecoration: "none",
                            fontWeight: "500",
                            "&:hover": { textDecoration: "underline" }
                        }}
                    >
                        <strong>06 Plug-in hybrids</strong>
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
                        <strong>01 / What&apos;s a ZEV?</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        ZEV stands for <strong>'Zero Emission Vehicle'.</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        And includes:
                        <br />
                        • Electric Vehicles (EVs)
                        <br />
                        • <strong>Plug-in Hybrids</strong> (PHEVs)
                        <br />
                        • Hydrogen Vehicles
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332' }}>
                        We&apos;ll mainly be discussing EVs with some discussion of PHEVs and not hydrogen as it remains a <strong>relatively difficult fuel</strong> to obtain, especially in remote and northern areas.
                    </Typography>
                </Box>

                {/* 02 */}
                <Box
                    id="panel2"
                    sx={{
                        bgcolor: '#fbfbfb',
                        borderRadius: 3,
                        p: 3
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>02 / How do EVs work?</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332' }}>
                        In some ways, they&apos;re more convenient than gas cars because generally, people charge them up at night or other times when they&apos;re not using them rather than having to stop and fuel them up as you would with a gas car. The exception to this is for long trips, when you need to stop at a <strong>fast charger</strong> to fuel up.
                    </Typography>
                </Box>

                {/* 03 */}
                <Box
                    id="panel3"
                    sx={{
                        bgcolor: '#fbfbfb',
                        borderRadius: 3,
                        p: 3
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>03 / Why choose electric?</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        There are several reasons people choose to buy an EV. For some, it&apos;s an economic decision. EVs are <strong>cheaper to fuel and maintain.</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Gas prices have consistently risen over time, and recent crises haven&apos;t helped. BC has among the <strong>lowest electricity prices</strong> in North America, making EVs an even more attractive choice.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        For some, concern for the environment is a major motivation. EVs are better for the environment. No tailpipe means <strong>no harmful exhaust fumes.</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        For others, reliability is a reason to choose electric. EVs have <strong>far fewer moving parts</strong> than a gas or diesel car, so there&apos;s less to go wrong.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Early EVs did not have <strong>much range before</strong> they&apos;d need to be charged up. Today, most new EVs have 400+ kms of range, which is getting close to the same range as a gas car.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332' }}>
                        Some choose EVs for their performance. EVs are fast and <strong>fun to drive.</strong>
                    </Typography>
                </Box>

                {/* 04 */}
                <Box
                    id="panel4"
                    sx={{
                        bgcolor: '#fbfbfb',
                        borderRadius: 3,
                        p: 3
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>04 / Maintenance</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>EVs cost less</strong> to maintain than gas or diesel cars because they:
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Don&apos;t need oil changes
                        <br />
                        Don&apos;t need tuneups
                        <br />
                        Have no exhaust system
                        <br />
                        Don&apos;t have a radiator &amp; cooling system
                        <br />
                        Have no transmission
                        <br />
                        Use <strong>regenerative braking,</strong> so require fewer brake jobs
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332' }}>
                        <strong>Regular maintenance</strong> for an EV is mainly checking tire pressure, filling up the washer fluid, and remembering to plug it in.
                    </Typography>
                </Box>

                {/* 05 */}
                <Box
                    id="panel5"
                    sx={{
                        bgcolor: '#fbfbfb',
                        borderRadius: 3,
                        p: 3
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>05 / Can I charge at home?</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        A major consideration to decide if an EV is right for you depends on whether you can <strong>charge at home.</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        If you have a driveway or garage and have access to a standard electrical outlet, generally you are good to go. If not, an EV may still be right for you if you have access to a <strong>Level 2</strong> charger at your workplace or at a public charger near where you live or work.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332' }}>
                        If neither of those are options for you, a <strong>plug-in hybrid</strong> may be a better choice.
                    </Typography>
                </Box>

                {/* 06 */}
                <Box
                    id="panel6"
                    sx={{
                        bgcolor: '#fbfbfb',
                        borderRadius: 3,
                        p: 3
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>06 / Plug-in hybrids</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>Plug-in hybrids</strong> (PHEVs) can make sense for people who aren&apos;t quite ready to switch over to a fully electric vehicle, or who don&apos;t have access to charging at home.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        PHEVs can give you the best of both worlds. You can <strong>fuel using electricity</strong> whenever you can to reduce your fuel costs, and use gas for long trips, or when charging isn&apos;t available.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        PHEVs typically have smaller <strong>batteries than EVs,</strong> so have less electric-only range. PHEVs are more complex than EVs and have all the maintenance issues of gas cars.
                    </Typography>
                </Box>
            </Box>

            <ChatbotLauncher />
        </Container>
    );
}