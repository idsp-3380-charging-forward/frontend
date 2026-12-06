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

export default function ChargingBasicsFullGuidePage() {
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
                <Link href="/charging-basics" style={{ color: '#177574', textDecoration: 'none', fontWeight: '500' }}>
                    Charging Basics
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
                        Charging, explained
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
                        <strong>01 The essentials</strong>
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
                        <strong>02 Power vs energy</strong>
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
                        <strong>03 Charging levels</strong>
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
                        <strong>04 Connectors & adapters</strong>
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
                        <strong>05 What affects charging speed?</strong>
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
                        <strong>06 Finding public charging</strong>
                    </Typography>

                    <Typography
                        variant="body2"
                        component="a"
                        href="#panel7"
                        sx={{
                            color: "#1b4332",
                            textDecoration: "none",
                            fontWeight: "500",
                            "&:hover": { textDecoration: "underline" }
                        }}
                    >
                        <strong>07 Choosing your charging routine</strong>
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
                        <strong>01 / The essentials</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Electric vehicles (EVs) are charged using different charger types, speeds, and connectors. Understanding a few core concepts helps you choose the most practical <strong>charging option</strong> for your needs.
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
                        <strong>02 / Power vs energy</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Kilowatts (kW) measure <strong>charging power</strong> — how fast electricity flows into the vehicle.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Kilowatt‑hours (kWh) <strong>measure energy</strong> — how much electricity a battery can store.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332' }}>
                        Higher kW <strong>means faster charging,</strong> while higher kWh means more driving range.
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
                        <strong>03 / Charging levels</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>Level 1</strong> (120 V)
                        <br />
                        Adds roughly 5–8 km of range per hour
                        <br />
                        Uses a standard household outlet
                        <br />
                        Best for overnight home charging and low daily driving
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>Level 2</strong> (208–240 V)
                        <br />
                        Adds about 20–60 km of range per hour
                        <br />
                        Common at homes, workplaces, and public locations
                        <br />
                        Ideal for daily charging during work or errands
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>DC Fast Charging</strong> (Level 3)
                        <br />
                        Can add 300–400 km of range per hour
                        <br />
                        Often found along highways and major travel routes
                        <br />
                        Best for road trips and quick recharging stops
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
                        <strong>04 / Connectors & adapters</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Type 1 / J1772
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Standard for <strong>Level 1</strong>
                        <br />
                        & Level 2 charging
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Tesla (NACS)
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Used by Tesla and increasingly adopted by other manufacturers Supports <strong>Level 1,</strong> 2 and DC fast charging
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        CSS Type 1
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Widely used for DC fast charging
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        CHAdeMO
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        An older fast‑<strong>charging option</strong> being phased out
                    </Typography>
                    
                    <Typography variant="body2" sx={{ color: '#1b4332' }}>
                        Adapters <strong>may allow vehicles</strong> to use chargers with different connector types.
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
                        <strong>05 / What affects charging speed?</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>Charging speed</strong> affects how much driving range is added per hour of charging, but real‑world results vary depending on:
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Battery state of charge; charging slows as the battery fills
                        <br />
                        Vehicle charging limits
                        <br />
                        Charger capacity
                        <br />
                        Battery management systems that protect battery health
                        <br />
                        <strong>Cold weather</strong> impacts; colder temperatures may temporarily slow charging speed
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
                        <strong>06 / Finding public charging</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>Public charging</strong> is widely available and getting easier to locate:
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        In‑<strong>vehicle navigation systems</strong> can show nearby chargers, availability, and compatible connector types.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Charging network mobile apps allow drivers to search for stations, check In‑<strong>charging speeds,</strong> see real‑time status, and start charging sessions.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Mapping apps and online tools, such as PlugShare, can be used to <strong>locate public chargers</strong> and do trip planning.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Public <strong>chargers are commonly</strong> found at shopping centres, workplaces, municipal parking, recreation facilities, and along highways.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332' }}>
                        Before plugging in, it’s a good idea to <strong>confirm the charger’s</strong> connector type, charging level, and availability to avoid delays.
                    </Typography>
                </Box>

                {/* 07 */}
                <Box
                    id="panel7"
                    sx={{
                        bgcolor: '#fbfbfb',
                        borderRadius: 3,
                        p: 3
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>07 / Choosing your charging routine</strong>
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        Most everyday charging happens at <strong>Level 1</strong> or Level 2.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332', mb: 2 }}>
                        <strong>DC fast charging</strong> is best used for long trips or when time is limited.
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#1b4332' }}>
                        The right choice <strong>depends on driving</strong> habits, vehicle capability, and access to charging infrastructure.
                    </Typography>
                </Box>
            </Box>

            <ChatbotLauncher />
        </Container>
    );
}