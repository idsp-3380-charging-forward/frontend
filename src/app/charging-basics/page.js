"use client";

import {
    ArrowForward as ArrowForwardIcon,
    ElectricalServices as ElectricalServicesIcon,
    ElectricBolt as ElectricBoltIcon,
    EvStationOutlined as EvStationOutlinedIcon,
    HomeOutlined as HomeOutlinedIcon,
    KeyboardArrowDown as KeyboardArrowDownIcon,
    MapOutlined as MapOutlinedIcon,
    Speed as SpeedIcon
} from '@mui/icons-material';
import { Box, Breadcrumbs, Button, Card, CardContent, Container, FormControl, MenuItem, Select, Typography } from '@mui/material';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import ChatbotLauncher from '../../components/features/chatbot/ChatbotLauncher';

export default function ChargingBasicsPage() {
    const [topic, setTopic] = useState('');

    return (
        <Container maxWidth="lg" sx={{ pt: 0, pb: 10, bgcolor: '#edf5f8' }}>
            {/* Header Section */}
            <Box
                sx={{
                    backgroundImage: 'url("/backgrounds/charging basics header.png")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    minHeight: { xs: 240, md: 300 },
                    mb: 3,
                    display: 'flex',
                    alignItems: 'center',
                    mx: { xs: -2, md: -3 },
                    px: { xs: 3, md: 7 },
                    py: { xs: 4, md: 5 }
                }}
            >
                <Box sx={{ maxWidth: 430 }}>
                    <Typography
                        variant="h3"
                        component="h1"
                        sx={{
                            fontWeight: 'bold',
                            mb: 2,
                            color: '#1b4332',
                            fontSize: { xs: '2rem', md: '2.75rem' }
                        }}
                    >
                        Make charging fit your life.
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{
                            color: '#1b4332',
                            fontSize: '1rem',
                            maxWidth: 360
                        }}
                    >
                        Understand your options at home, at work, and on the road.
                    </Typography>
                </Box>
            </Box>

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
                    Explore
                </Link>

                <Typography
                    sx={{
                        fontWeight: 'bold',
                        color: '#1b4332'
                    }}
                >
                    Charging Basics
                </Typography>
            </Breadcrumbs>

            {/* Browse Topics */}
            <Typography
                variant="subtitle1"
                fontWeight="bold"
                sx={{
                    mb: 2,
                    color: '#1b4332'
                }}
            >
                <strong>Browse topics</strong>
            </Typography>

            {/* Topic Cards Grid */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                    gap: 3,
                    mb: 4
                }}
            >
                <Card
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
                            src="/vectors/PowerVSEnergy.svg"
                            alt="Power versus energy"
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
                                <strong>Power vs energy</strong>
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{ color: 'text.secondary' }}
                            >
                                kW measures <strong>charging power.</strong> kWh measures stored energy. Higher kW means faster charging; higher kWh means more range.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href="/charging-basics/full-guide"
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
                </Card>

                <Card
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
                            src="/vectors/chargingLevels.svg"
                            alt="Choose a charging level"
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
                                <strong>Choose a charging level</strong>
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{ color: 'text.secondary' }}
                            >
                                <strong>Level 1:</strong> household outlets. Level 2: homes, workplaces, and public locations. DC fast: road trips and quick stops.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href="/charging-basics/full-guide"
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
                </Card>

                <Card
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
                            src="/vectors/knowYourCharger.svg"
                            alt="Know your connector"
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
                                <strong>Know your connector</strong>
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{ color: 'text.secondary' }}
                            >
                                Explore J1772, NACS, CCS Type 1, and CHAdeMO. <strong>Connector compatibility</strong> matters before you plug in.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href="/charging-basics/full-guide"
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
                </Card>

                <Card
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
                            src="/vectors/whatAffectsSpd.svg"
                            alt="What affects speed?"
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
                                <strong>What affects speed?</strong>
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{ color: 'text.secondary' }}
                            >
                                Battery charge, vehicle limits, charger capacity, battery management, and <strong>cold weather</strong> affect charging speed.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href="/charging-basics/full-guide"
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
                </Card>

                <Card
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
                            src="/vectors/publicCharging.svg"
                            alt="Find public charging"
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
                                <strong>Find public charging</strong>
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{ color: 'text.secondary' }}
                            >
                                Use in-vehicle navigation, <strong>charging network apps,</strong> or tools such as
                                PlugShare. Check connector type and availability.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href="/charging-basics/full-guide"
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
                </Card>

                <Card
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
                            src="/vectors/buildingRoutine.svg"
                            alt="Build your routine"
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
                                <strong>Build your routine</strong>
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{ color: 'text.secondary' }}
                            >
                                <strong>Level 1</strong> or 2 suits everyday charging. DC fast charging is useful on longer trips or when time is limited.
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href="/charging-basics/full-guide"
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
                </Card>
            </Box>

            {/* Complete Picture Banner */}
            <Box
                sx={{
                    bgcolor: '#9fcddb',
                    borderRadius: 4,
                    p: 4,
                    mb: 4,
                    position: 'relative',
                    overflow: 'visible'
                }}
            >
                <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{ color: '#1b4332', mb: 1 }}
                >
                    <strong>In-Depth EV Information</strong>
                </Typography>

                <Typography
                    variant="body2"
                    sx={{
                    color: '#1b4332',
                    mb: 2,
                    maxWidth: 520
                    }}
                >
                    Find all the original information together in the Charging Basics <strong>full guide.</strong>
                </Typography>

                <Button
                    component={Link}
                    href="/charging-basics/full-guide"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                    p: 0,
                    color: '#177574',
                    textTransform: 'none',
                    fontWeight: 'bold',
                    '&:hover': {
                        bgcolor: 'transparent',
                        textDecoration: 'underline'
                    }
                    }}
                >
                    <strong>Read the full guide</strong>
                </Button>
            </Box>

            {/* Continue Button */}
            <Button
                component={Link}
                href="/cost-calculator"
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                    bgcolor: '#177574',
                    color: 'white',
                    fontWeight: 'bold',
                    py: 2,
                    px: 4,
                    borderRadius: 2,
                    textTransform: 'none',
                    boxShadow: 'none',
                    width: { xs: '100%', sm: 'auto' },
                    justifyContent: 'space-between',
                    '&:hover': { bgcolor: '#125c5b', boxShadow: 'none' }
                }}
            >
                <strong>Continue to Cost Calculator</strong>
            </Button>

            <ChatbotLauncher />
        </Container>
    );
}