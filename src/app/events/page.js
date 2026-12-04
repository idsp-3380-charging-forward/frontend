"use client";

import {
    ArrowForward as ArrowForwardIcon,
    KeyboardArrowDown as KeyboardArrowDownIcon
} from '@mui/icons-material';
import { Accordion, AccordionSummary, AccordionDetails, Box, Breadcrumbs, Button, Container, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import ChatbotLauncher from '../../components/features/chatbot/ChatbotLauncher';

export default function EventsPage() {
    return (
        <Container maxWidth="lg" sx={{ pt: 0, pb: 10, bgcolor: '#edf5f8' }}>
            <Box
                sx={{
                    backgroundImage: 'url("/backgrounds/events header.png")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    minHeight: { xs: 220, md: 280 },
                    mx: { xs: -2, md: -3 },
                    mb: 3
                }}
            />

            {/* Breadcrumbs */}
            <Breadcrumbs
                separator="/"
                aria-label="breadcrumb"
                sx={{
                    mb: 3,
                    maxWidth: 1120,
                    width: '100%',
                    mx: 'auto',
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

                <Typography
                    color="text.primary"
                    sx={{
                        fontWeight: 'bold',
                        color: '#1b4332'
                    }}
                >
                    Events
                </Typography>
            </Breadcrumbs>

            {/* Upcoming Events */}
            <Typography
                variant="h3"
                component="h1"
                sx={{
                    fontWeight: 'bold',
                    mb: 3,
                    color: '#1b4332',
                    fontSize: { xs: '2rem', md: '2.75rem' },
                    maxWidth: 820,
                    mx: 'auto'
                }}
            >
                Upcoming events
            </Typography>

            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 3,
                    maxWidth: 820,
                    width: '100%',
                    mx: 'auto',
                    mb: 3,
                    position: 'relative',
                    top: { xs: 0, md: -65 }
                }}
            >
                <Box>
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 'bold',
                            color: '#1b4332',
                            mb: 1
                        }}
                    >
                        No Upcoming Events
                    </Typography>

                    <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#1b4332', mb: 1 }}>
                        Check back for more <strong>upcoming events!</strong>
                    </Typography>
                </Box>

                <Box
                    component="img"
                    src="/vectors/Events.svg"
                    alt="Calendar"
                    sx={{
                        width: { xs: 110, md: 160 },
                        height: 'auto',
                        objectFit: 'contain',
                        position: 'relative',
                        left: { xs: 0, md: -230 },
                        top: { xs: 0, md: -45 }
                    }}
                />
            </Box>

            <Box sx={{ mb: 5, maxWidth: 820, mx: 'auto', position: 'relative', top: { xs: 0, md: -75 } }}>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 'bold',
                        color: '#1b4332',
                        mb: 2
                    }}
                >
                    Previous Events
                </Typography>

                <Stack spacing={1.5}>
                    {[
                        {
                            title: 'Deroche, BC - October 31',
                            details: (
                                <>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontWeight: 'bold'
                                        }}
                                    >
                                        Saturday, October 31, 10 am – 4 pm
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontWeight: 'bold',
                                            mb: 1
                                        }}
                                    >
                                        Deroche Community, 41350 Lougheed Highway
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        sx={{
                                            mb: 2
                                        }}
                                    >
                                        A free afternoon with free hot dogs, and a chance to get behind the wheel of an electric vehicle.
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        sx={{
                                            mb: 0.5
                                        }}
                                    >
                                        Come by to:
                                    </Typography>

                                    <Typography variant="body2">
                                        • Test drive an EV and see how it feels on the road
                                    </Typography>

                                    <Typography variant="body2">
                                        • Try charging one and see how simple it can be
                                    </Typography>

                                    <Typography variant="body2">
                                        • Ask your questions about{' '}<strong>winter driving,</strong> range, charging, costs and more
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        sx={{
                                            mb: 2
                                        }}
                                    >
                                        • Get practical, unbiased information about EVs and what makes sense for life in Canada
                                    </Typography>

                                    <Typography variant="body2">
                                        <strong>No sales pitch.</strong> Just a fun, free afternoon and a chance to experience an EV for yourself.
                                    </Typography>
                                </>
                            )
                        },

                        {
                            title: 'Whitehorse, Yukon - September 12',
                            details: (
                                <Typography variant="body2">
                                    Event details coming soon.
                                </Typography>
                            )
                        },

                        {
                            title: 'Dawson Creek, BC - July 12',
                            details: (
                                <Typography variant="body2">
                                    Event details coming soon.
                                </Typography>
                            )
                        },

                        {
                            title: 'Prince George, BC - May 30',
                            details: (
                                <Typography variant="body2">
                                    Event details coming soon.
                                </Typography>
                            )
                        },

                        {
                            title: 'Terrace, BC - May 8',
                            details: (
                                <Typography variant="body2">
                                    Event details coming soon.
                                </Typography>
                            )
                        }
                    ].map((event) => (
                        <Accordion
                            key={event.title}
                            disableGutters
                            elevation={0}
                            sx={{
                                bgcolor: 'white',
                                borderRadius: '8px !important',
                                '&:before': {
                                    display: 'none'
                                }
                            }}
                        >
                            <AccordionSummary
                                expandIcon={
                                    <KeyboardArrowDownIcon
                                        sx={{
                                            color: '#1b4332'
                                        }}
                                    />
                                }
                                sx={{
                                    px: 2,
                                    minHeight: 48,
                                    '& .MuiAccordionSummary-content': {
                                        my: 1
                                    }
                                }}
                            >
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 'bold',
                                        color: '#1b4332'
                                    }}
                                >
                                    {event.title}
                                </Typography>
                            </AccordionSummary>

                            <AccordionDetails
                                sx={{
                                    px: 2,
                                    pb: 2
                                }}
                            >
                                {event.details}
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </Stack>
            </Box>

            {/* Keep learning in the meantime Section */}
            <Box sx={{ mb: 4, maxWidth: 820, width: '100%', mx: 'auto', position: 'relative', top: { xs: 0, md: -55 } }}>
                <Typography variant="h5" fontWeight="bold" sx={{ mb: 3, color: '#1b4332' }}>
                    <strong>Keep learning in the meantime</strong>
                </Typography>
                <Stack spacing={2}>
                    <Button
                        component={Link}
                        href="/zevs-101"
                        endIcon={<ArrowForwardIcon sx={{ color: '#1b4332' }} />}
                        sx={{ bgcolor: '#9fcddb', color: '#1b4332', py: 2, px: 3, borderRadius: 2, justifyContent: 'space-between', textTransform: 'none', fontWeight: 'bold', boxShadow: 'none', '&:hover': { bgcolor: '#8abdc9' } }}
                    >
                        Explore ZEVs 101
                    </Button>
                    <Button
                        component={Link}
                        href="/charging-basics"
                        endIcon={<ArrowForwardIcon sx={{ color: '#1b4332' }} />}
                        sx={{ bgcolor: '#9fcddb', color: '#1b4332', py: 2, px: 3, borderRadius: 2, justifyContent: 'space-between', textTransform: 'none', fontWeight: 'bold', boxShadow: 'none', '&:hover': { bgcolor: '#8abdc9' } }}
                    >
                        Explore Charging Basics
                    </Button>
                </Stack>
            </Box>

            <ChatbotLauncher />
        </Container>
    );
}