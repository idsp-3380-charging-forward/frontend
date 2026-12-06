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
                <ContentCard title='ZEVs 101'>
                    <div className="content-card__image-container">
                        <img
                            className='content-card__image'
                            src='/vectors/whatsAZEV.svg'
                            alt="What's a ZEV?"
                        />
                    </div>
                    <p className='content-card__body-text'>
                        ZEV means &quot;Zero Emission
                        Vehicle&quot;. Explore electric
                        vehicles,{" "}
                        <strong>plug-in hybrids,</strong>{" "}
                        and hydrogen vehicles.
                    </p>

                    <a
                        className='content-card__button'
                        href='/zevs-101/full-guide'>
                        Learn more
                        <img
                            className='icon icon--arrow'
                            src='/icons/arrow-right.svg'></img>
                    </a>
                </ContentCard>

                {/* <Card
                    variant="outlined"
                    sx={{
                        borderRadius: 4,
                        display: 'flex',
                        overflow: 'hidden',
                        borderColor: '#e0e0e0',
                        bgcolor: '#fbfbfb'
                    }}
                >
                    <Box
                        sx={{
                            width: 120,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                        }}
                    >
                        <Image
                            src="/vectors/whatsAZEV.svg"
                            alt="What's a ZEV?"
                            width={100}
                            height={100}
                            style={{ objectFit: 'contain' }}
                        />
                    </Box>

                    <CardContent
                        sx={{
                            flexGrow: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }}
                    >
                        <Box>
                            <Typography
                                variant="h6"
                                fontWeight="bold"
                                sx={{ mb: 1.5, color: '#1b4332' }}
                            >
                                <strong>What&apos;s a ZEV?</strong>
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{ color: 'text.secondary' }}
                            >
                                ZEV means &quot;Zero Emission Vehicle&quot;. Explore electric vehicles, <strong>plug-in hybrids,</strong> and hydrogen vehicles.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href="/zevs-101/full-guide"
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                p: 0,
                                mt: 2,
                                width: '100%',
                                justifyContent: 'space-between',
                                color: '#177574',
                                textTransform: 'none',
                                fontWeight: 'bold',
                                '&:hover': {
                                    bgcolor: 'transparent',
                                    textDecoration: 'underline'
                                }
                            }}
                        >
                            Learn more
                        </Button>
                    </CardContent>
                </Card> */}

                <Card
                    variant='outlined'
                    sx={{
                        borderRadius: 4,
                        display: "flex",
                        overflow: "hidden",
                        borderColor: "#e0e0e0",
                        bgcolor: "#fbfbfb",
                    }}>
                    <Box
                        sx={{
                            width: 120,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}>
                        <Image
                            src='/vectors/howDoZEVsWork.svg'
                            alt='How do EVs work?'
                            width={100}
                            height={100}
                            style={{ objectFit: "contain" }}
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
                                    mb: 1.5,
                                    color: "#1b4332",
                                }}>
                                <strong>
                                    How do EVs work?
                                </strong>
                            </Typography>

                            <Typography
                                variant='body2'
                                sx={{
                                    color: "text.secondary",
                                }}>
                                Charge when you&apos;re not
                                using the car. On long
                                trips, plan a stop at a{" "}
                                <strong>
                                    fast charger.
                                </strong>
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href='/zevs-101/full-guide'
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                p: 0,
                                mt: 2,
                                width: "100%",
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
                            Learn more
                        </Button>
                    </CardContent>
                </Card>

                <Card
                    variant='outlined'
                    sx={{
                        borderRadius: 4,
                        display: "flex",
                        overflow: "hidden",
                        borderColor: "#e0e0e0",
                        bgcolor: "#fbfbfb",
                    }}>
                    <Box
                        sx={{
                            width: 120,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}>
                        <Image
                            src='/vectors/yChooseElec.svg'
                            alt='Why choose electric?'
                            width={100}
                            height={100}
                            style={{ objectFit: "contain" }}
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
                                    mb: 1.5,
                                    color: "#1b4332",
                                }}>
                                <strong>
                                    Why choose electric?
                                </strong>
                            </Typography>

                            <Typography
                                variant='body2'
                                sx={{
                                    color: "text.secondary",
                                }}>
                                Lower fuel and maintenance
                                costs,{" "}
                                <strong>
                                    no tailpipe exhaust,
                                </strong>{" "}
                                fewer moving parts, and
                                responsive performance.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href='/zevs-101/full-guide'
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                p: 0,
                                mt: 2,
                                width: "100%",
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
                            Learn more
                        </Button>
                    </CardContent>
                </Card>

                <Card
                    variant='outlined'
                    sx={{
                        borderRadius: 4,
                        display: "flex",
                        overflow: "hidden",
                        borderColor: "#e0e0e0",
                        bgcolor: "#fbfbfb",
                    }}>
                    <Box
                        sx={{
                            width: 120,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}>
                        <Image
                            src='/vectors/maintenance.svg'
                            alt='Maintenance, simplified'
                            width={100}
                            height={100}
                            style={{ objectFit: "contain" }}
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
                                    mb: 1.5,
                                    color: "#1b4332",
                                }}>
                                <strong>
                                    Maintenance, simplified
                                </strong>
                            </Typography>

                            <Typography
                                variant='body2'
                                sx={{
                                    color: "text.secondary",
                                }}>
                                <strong>
                                    No oil changes
                                </strong>{" "}
                                or tuneups. Regenerative
                                braking means fewer brake
                                jobs.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href='/zevs-101/full-guide'
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                p: 0,
                                mt: 2,
                                width: "100%",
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
                            Learn more
                        </Button>
                    </CardContent>
                </Card>

                <Card
                    variant='outlined'
                    sx={{
                        borderRadius: 4,
                        display: "flex",
                        overflow: "hidden",
                        borderColor: "#e0e0e0",
                        bgcolor: "#fbfbfb",
                    }}>
                    <Box
                        sx={{
                            width: 120,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}>
                        <Image
                            src='/vectors/Charging@Home.svg'
                            alt='Can I charge at home?'
                            width={100}
                            height={100}
                            style={{ objectFit: "contain" }}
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
                                    mb: 1.5,
                                    color: "#1b4332",
                                }}>
                                <strong>
                                    Can I charge at home?
                                </strong>
                            </Typography>

                            <Typography
                                variant='body2'
                                sx={{
                                    color: "text.secondary",
                                }}>
                                Access to a household
                                outlet, workplace charging,
                                or nearby{" "}
                                <strong>
                                    public charging
                                </strong>{" "}
                                can help you decide.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href='/zevs-101/full-guide'
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                p: 0,
                                mt: 2,
                                width: "100%",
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
                            Learn more
                        </Button>
                    </CardContent>
                </Card>

                <Card
                    variant='outlined'
                    sx={{
                        borderRadius: 4,
                        display: "flex",
                        overflow: "hidden",
                        borderColor: "#e0e0e0",
                        bgcolor: "#fbfbfb",
                    }}>
                    <Box
                        sx={{
                            width: 120,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}>
                        <Image
                            src='/vectors/plugInHybrd.svg'
                            alt='What about plug-in hybrids?'
                            width={100}
                            height={100}
                            style={{ objectFit: "contain" }}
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
                                    mb: 1.5,
                                    color: "#1b4332",
                                }}>
                                <strong>
                                    What about plug-in
                                    hybrids?
                                </strong>
                            </Typography>

                            <Typography
                                variant='body2'
                                sx={{
                                    color: "text.secondary",
                                }}>
                                PHEVs combine{" "}
                                <strong>
                                    electric driving with a
                                    gas option,
                                </strong>{" "}
                                but have less electric-only
                                range and more maintenance.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href='/zevs-101/full-guide'
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                p: 0,
                                mt: 2,
                                width: "100%",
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
                            Learn more
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Complete Picture Banner */}
            <Box
                sx={{
                    bgcolor: "#9fcddb",
                    borderRadius: 4,
                    p: 4,
                    mb: 4,
                }}>
                <Typography
                    variant='h6'
                    fontWeight='bold'
                    sx={{ color: "#1b4332", mb: 1 }}>
                    <strong>In-Depth EV Information</strong>
                </Typography>

                <Typography
                    variant='body2'
                    sx={{ color: "#1b4332", mb: 2 }}>
                    Find all the{" "}
                    <strong>original information</strong>{" "}
                    together in the ZEVs 101 full guide.
                </Typography>

                <Button
                    component={Link}
                    href='/zevs-101/full-guide'
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                        p: 0,
                        justifyContent: "flex-start",
                        color: "#177574",
                        textTransform: "none",
                        fontWeight: "bold",
                        "&:hover": {
                            bgcolor: "transparent",
                            textDecoration: "underline",
                        },
                    }}>
                    <strong>Read the full guide</strong>
                </Button>
            </Box>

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
