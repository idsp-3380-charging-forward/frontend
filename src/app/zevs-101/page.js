"use client";

import ContentCard from "../../components/ui/ContentCard";
import {
    ArrowForward as ArrowForwardIcon,
    KeyboardArrowDown as KeyboardArrowDownIcon,
} from "@mui/icons-material";
import {
    Box,
    Breadcrumbs,
    Button,
    Card,
    CardContent,
    Container,
    FormControl,
    MenuItem,
    Select,
    Typography,
} from "@mui/material";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ChatbotLauncher from "../../components/features/chatbot/ChatbotLauncher";

export default function Zevs101Page() {
    const [topic, setTopic] = useState("");

    return (
        <Container
            maxWidth='lg'
            sx={{ pt: 0, pb: 10, bgcolor: "#edf5f8" }}>
            {/* Header Section */}
            <Box
                sx={{
                    backgroundImage:
                        'url("/backgrounds/zev 101 header.png")',
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    minHeight: { xs: 240, md: 300 },
                    mb: 3,
                    display: "flex",
                    alignItems: "center",
                    mx: { xs: -2, md: -3 },
                    px: { xs: 3, md: 7 },
                    py: { xs: 4, md: 5 },
                }}>
                <Box sx={{ maxWidth: 430 }}>
                    <Typography
                        variant='h3'
                        component='h1'
                        sx={{
                            fontWeight: "bold",
                            mb: 2,
                            color: "#1b4332",
                            fontSize: {
                                xs: "2rem",
                                md: "2.75rem",
                            },
                        }}>
                        Meet your electric options.
                    </Typography>

                    <Typography
                        variant='body1'
                        sx={{
                            color: "#222",
                            fontSize: "1rem",
                            maxWidth: 360,
                        }}>
                        Start with{" "}
                        <strong>the essentials,</strong>{" "}
                        then explore the details that matter
                        to you.
                    </Typography>
                </Box>
            </Box>

            {/* Breadcrumbs */}
            <Breadcrumbs
                separator='/'
                aria-label='breadcrumb'
                sx={{
                    mb: 3,
                    "& .MuiBreadcrumbs-separator": {
                        color: "#177574",
                    },
                }}>
                <Link
                    href='/'
                    style={{
                        color: "#177574",
                        textDecoration: "none",
                        fontWeight: "500",
                    }}>
                    Home
                </Link>

                <Link
                    href='/learn'
                    style={{
                        color: "#177574",
                        textDecoration: "none",
                        fontWeight: "500",
                    }}>
                    Learn
                </Link>

                <Typography
                    sx={{
                        fontWeight: "bold",
                        color: "#1b4332",
                    }}>
                    ZEVs 101
                </Typography>
            </Breadcrumbs>

            {/* Browse Topics */}
            <Typography
                variant='subtitle1'
                fontWeight='bold'
                sx={{ mb: 2, color: "#1b4332" }}>
                <strong>Browse topics</strong>
            </Typography>

            {/* Topic Cards Grid */}
            <div className='content-card__container'>
                <ContentCard
                    title='ZEVs 101'
                    imageSrc='/vectors/whatsAZEV.svg'
                    altText="What's a ZEV?">
                    <p>
                        ZEV means "Zero Emission Vehicle".
                        Explore electric vehicles,{" "}
                        <strong>plug-in hybrids,</strong>{" "}
                        and hydrogen vehicles.
                    </p>
                    <div className='content-card__button-container'>
                        <a
                            className='content-card__button content-card__button--primary'
                            href='/zevs-101/full-guide'>
                            Learn more
                            <img
                                className='icon icon--arrow'
                                src='/icons/arrow-right.svg'></img>
                        </a>
                    </div>
                </ContentCard>
                <ContentCard
                    title='How do EVs Work?'
                    imageSrc='/vectors/howDoZEVsWork.svg'
                    altText='How do EVs work?'>
                    <p>
                        Charge when you're not using the
                        car. On long trips, plan a stop at a{" "}
                        <strong>fast charger.</strong>
                    </p>
                    <div className='content-card__button-container'>
                        <a
                            className='content-card__button content-card__button--primary'
                            href='/zevs-101/full-guide'>
                            Learn more
                            <img
                                className='icon icon--arrow'
                                src='/icons/arrow-right.svg'
                            />
                        </a>
                    </div>
                </ContentCard>
                <ContentCard
                    title='Why Choose Electric?'
                    imageSrc='/vectors/yChooseElec.svg'
                    altText='Why choose electric?'>
                    <p>
                        Lower fuel and maintenance costs,{" "}
                        <strong>
                            no tailpipe exhaust,
                        </strong>{" "}
                        fewer moving parts, and responsive
                        performance.
                    </p>
                    <div className='content-card__button-container'>
                        <a
                            className='content-card__button content-card__button--primary'
                            href='/zevs-101/full-guide'>
                            Learn more
                            <img
                                className='icon icon--arrow'
                                src='/icons/arrow-right.svg'></img>
                        </a>
                    </div>
                </ContentCard>
                <ContentCard
                    title='Maintenance, simplified'
                    imageSrc='/vectors/maintenance.svg'
                    altImage='Maintenance, simplified'>
                    <p>
                        <strong>No oil changes</strong> or
                        tuneups. Regenerative braking means
                        fewer brake jobs.
                    </p>
                    <div className='content-card__button-container'>
                        <a
                            className='content-card__button content-card__button--primary'
                            href='/zevs-101/full-guide'>
                            Learn more
                            <img
                                className='icon icon--arrow'
                                src='/icons/arrow-right.svg'></img>
                        </a>
                    </div>
                </ContentCard>
                <ContentCard
                    title='Can I charge at home?'
                    imageSrc='/vectors/Charging@Home.svg'
                    altText='Can I charge at home?'>
                    <p>
                        Access to a household outlet,
                        workplace charging, or nearby{" "}
                        <strong>public charging</strong> can
                        help you decide.
                    </p>
                    <div className='content-card__button-container'>
                        <a
                            className='content-card__button content-card__button--primary'
                            href='/zevs-101/full-guide'>
                            Learn more
                            <img
                                className='icon icon--arrow'
                                src='/icons/arrow-right.svg'></img>
                        </a>
                    </div>
                </ContentCard>
                <ContentCard
                    title='What about plug-in
                                    hybrids?'
                    imageSrc='/vectors/plugInHybrd.svg'
                    altText='What about plug-in hybrids?'>
                    <p>
                        PHEVs combine{" "}
                        <strong>
                            electric driving with a gas
                            option,
                        </strong>{" "}
                        but have less electric-only range
                        and more maintenance.
                    </p>
                    <div className='content-card__button-container'>
                        <a
                            className='content-card__button content-card__button--primary'
                            href='/zevs-101/full-guide'>
                            Learn more
                            <img
                                className='icon icon--arrow'
                                src='/icons/arrow-right.svg'></img>
                        </a>
                    </div>
                </ContentCard>
            </div>

            {/* Complete Picture Banner */}
            <ContentCard title='In-Depth EV Information'>
                <p>
                    Find all the{" "}
                    <strong>original information</strong>{" "}
                    together in the ZEVs 101 full guide.
                </p>
                <div className='content-card__button-container'>
                    <a
                        className='content-card__button'
                        href='/zevs-101/full-guide'>
                        Read the full guide
                        <img
                            className='icon icon--arrow'
                            src='/icons/arrow-right.svg'></img>
                    </a>
                </div>
            </ContentCard>

            {/* Continue Button */}
            <Button
                component={Link}
                href='/charging-basics'
                variant='contained'
                endIcon={<ArrowForwardIcon />}
                sx={{
                    bgcolor: "#177574",
                    color: "white",
                    fontWeight: "bold",
                    py: 2,
                    px: 4,
                    borderRadius: 2,
                    textTransform: "none",
                    boxShadow: "none",
                    width: { xs: "100%", sm: "auto" },
                    justifyContent: "space-between",
                    "&:hover": {
                        bgcolor: "#125c5b",
                        boxShadow: "none",
                    },
                }}>
                <strong>Continue to Charging Basics</strong>
            </Button>

            <ChatbotLauncher />
        </Container>
    );
}
