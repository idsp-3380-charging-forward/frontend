"use client";

import {
    ArrowForward as ArrowForwardIcon,
    Check as CheckIcon,
    KeyboardArrowUp as KeyboardArrowUpIcon
} from '@mui/icons-material';
import { Accordion, AccordionSummary, AccordionDetails, Box, AccordionDetailsBox, Breadcrumbs, Button, Card, CardContent, Container, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import ChatbotLauncher from '../../components/features/chatbot/ChatbotLauncher';
import Image from "next/image";

export default function MythsRumorsPage() {
    return (
        <Container maxWidth="lg" sx={{ pt: 0, pb: 10, bgcolor: '#edf5f8' }}>
            {/* Hero */}
            <Box
                sx={{
                    backgroundImage: 'url("/backgrounds/myths and rumors header.png")',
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
                    mb: 4,
                    ml: { xs: 0, md: 4 },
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
                    sx={{
                        fontWeight: 'bold',
                        color: '#1b4332'
                    }}
                >
                    Myths & Rumors
                </Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    mb: 4,
                    maxWidth: 900,
                    width: '100%',
                    mx: 'auto',
                    position: 'relative',
                    left: { xs: -18, md: -40 }
                }}
            >
                <Image
                    src="/vectors/myths&rumors.svg"
                    alt="Myths and Rumors"
                    width={110}
                    height={110}
                />

                <Box>
                    <Typography
                        variant="h3"
                        component="h1"
                        sx={{
                            fontWeight: 'bold',
                            color: '#1b4332',
                            mb: 1,
                            fontSize: { xs: '2rem', md: '2.75rem' }
                        }}
                    >
                        Myths & Rumors
                    </Typography>

                    <Typography variant="body1">
                        Explore the costs of driving electric, from the <strong>purchase price</strong> to fuel and maintenance.
                    </Typography>
                </Box>
            </Box>

            {/* A common concern Section */}
            <Typography
                variant="h6"
                fontWeight="bold"
                sx={{
                    mb: 2,
                    color: '#1b4332',
                    maxWidth: 760,
                    width: '100%',
                    mx: 'auto'
                }}
            >
                <strong>A common concern</strong>
            </Typography>

            <Stack
                spacing={1.5}
                sx={{
                    mb: 4,
                    maxWidth: 820,
                    width: '100%',
                    mx: 'auto',
                    position: 'relative',
                    left: { xs: 0, md: 30 }
                }}
            >
                <Accordion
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
                        expandIcon={<KeyboardArrowUpIcon />}
                        sx={{
                            px: 2,
                            fontWeight: 'bold',
                            color: '#1b4332'
                        }}
                    >
                        Electric Vehicles are too expensive.
                    </AccordionSummary>

                    <AccordionDetails sx={{ px: 2, pb: 3, }}>
                        <Typography variant="body2" sx={{ mb: 2, fontStyle: 'italic', }}>
                            EVs cost less than most people think.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2, }}>
                            The sticker price on an EV can look high, but that&apos;s only part of the story.
                            Once you factor in what you actually spend over time, EVs often come out ahead.
                            Electricity costs a fraction of what gasoline does. Charging an EV in Canada
                            works out to roughly the same as paying about 40 cents per litre for gas.
                            Most Canadian EV drivers save around <strong>$3,000 a year</strong> in fuel alone
                            just by going electric. Maintenance is also much cheaper: no oil changes, fewer
                            brake jobs (EVs use regenerative braking, so brake pads last much longer), and
                            far fewer moving parts to wear out or break. The upfront price gap between EVs
                            and gas vehicles is also shrinking every year.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            Be sure to check our{" "}
                            <Link
                                href="/cost-calculator"
                                style={{
                                    color: 'inherit',
                                    textDecoration: 'underline'
                                }}
                            >
                                ZEV Cost Calculator
                            </Link>{" "}
                            to compare total cost of ownership including{" "}
                            <strong>fuel and maintenance</strong> of EVs, plugin hybrids, and gas cars.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            When you look at the whole picture, EVs usually come out ahead. On average,
                            EVs carry an $11,000 higher purchase price but generate over $15,000 in savings
                            over time — a <strong>net benefit</strong> of roughly $4,000. And there are rebates.
                            Canada&apos;s federal iZEV program offers up to $5,000 off eligible vehicles, and
                            several provinces pile additional rebates on top of that.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            Used EVs are also becoming <strong>more available and affordable</strong> as more
                            vehicles hit the secondhand market — so even if a new EV is out of reach, there
                            are increasingly good options to consider.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            <Link
                                href="https://evbuyersguide.caa.ca/content/costs"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'inherit',
                                    textDecoration: 'underline',
                                    fontStyle: 'italic'
                                }}
                            >
                                CAA EV Buyer&apos;s Guide — Cost of Ownership
                            </Link>
                        </Typography>

                        <Typography variant="body2">
                            <Link
                                href="https://cleanenergycanada.org/charging-an-ev-equal-to-paying-40-cents-a-litre-for-gas-report/"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'inherit',
                                    textDecoration: 'underline',
                                    fontStyle: 'italic'
                                }}
                            >
                                Clean Energy Canada — Charging Equals 40 Cents/Litre
                            </Link>
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                <Accordion
                    disableGutters
                    elevation={0}
                    sx={{
                        bgcolor: 'white',
                        borderRadius: '8px !important',
                        '&:before': { display: 'none' }
                    }}
                >
                    <AccordionSummary
                        expandIcon={<KeyboardArrowUpIcon />}
                        sx={{ px: 2, fontWeight: 'bold', color: '#1b4332' }}
                    >
                        You&apos;ll be stranded because there aren&apos;t enough public chargers.
                    </AccordionSummary>

                    <AccordionDetails sx={{ px: 2, pb: 3 }}>
                        <Typography variant="body2" sx={{ mb: 2, fontStyle: 'italic' }}>
                            Most charging happens right at home.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            Most people don&apos;t need <strong>public charging</strong> nearly as often as
                            they think. According to Natural Resources Canada, over 80% of EV owners do
                            their charging at home — usually overnight, just like plugging in a phone.
                            You wake up every morning with a full battery. And for those times you do need
                            a public charger, there are far more available than most people realize — the
                            network has grown significantly and keeps expanding.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            People consistently underestimate how many <strong>public charging</strong>{" "}
                            stations are already out there — and the number keeps growing. In Canadian
                            cities, chargers can be found at shopping centres, parking garages, hotels,
                            workplaces, and along major highways. For urban drivers, public charging is
                            genuinely convenient and increasingly hard to miss.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            That said, it&apos;s worth being honest: if you live in a remote or northern
                            community, the picture is different. <strong>Public charging</strong>{" "}
                            infrastructure in those areas is still catching up, and long stretches of
                            highway between towns can make longer trips require more planning. For people
                            in those situations, an EV works best when paired with home charging for daily
                            driving, and trip planning tools for longer journeys.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            The bottom line: for the majority of Canadians who live in or near urban
                            centres, <strong>public charging</strong> is far more accessible than they
                            think. For those in truly remote areas, it&apos;s a real consideration — but
                            home charging still handles the bulk of everyday needs, and the rural network
                            is expanding steadily.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            <Link
                                href="https://natural-resources.canada.ca/energy-efficiency/transportation-energy-efficiency/resource-library/electric-vehicle-charging-infrastructure-canada"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                color: 'inherit',
                                textDecoration: 'underline',
                                fontStyle: 'italic'
                                }}
                            >
                                Natural Resources Canada — EV Charging Infrastructure in Canada
                            </Link>
                        </Typography>

                        <Typography variant="body2">
                            <Link
                                href="https://www.cbc.ca/news/canada/sudbury/ev-charging-gap-1.7021356"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'inherit',
                                    textDecoration: 'underline',
                                    fontStyle: 'italic'
                                }}
                            >
                                CBC News — Canada&apos;s EV Charging Gap
                            </Link>
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                <Accordion
                    disableGutters
                    elevation={0}
                    sx={{
                        bgcolor: 'white',
                        borderRadius: '8px !important',
                        '&:before': { display: 'none' }
                    }}
                >
                    <AccordionSummary
                        expandIcon={<KeyboardArrowUpIcon />}
                        sx={{ px: 2, fontWeight: 'bold', color: '#1b4332' }}
                    >
                        EV&apos;s don&apos;t have enough range for real-world driving.
                    </AccordionSummary>

                    <AccordionDetails sx={{ px: 2, pb: 3 }}>
                        <Typography variant="body2" sx={{ mb: 2, fontStyle: 'italic' }}>
                            Your <strong>daily drive</strong> is a small fraction of what an EV can handle.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            Modern EVs routinely offer 350 to 500+ kilometres on a single charge. The{" "}
                            <strong>average Canadian drives</strong> roughly 50 kilometres a day. That
                            means a typical EV has anywhere from six to ten days of normal driving in it
                            before needing a charge. In rural areas with longer drives to town or the
                            nearest service, that number might be higher — but most people&apos;s daily
                            mileage is still well under 150 kilometres.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            For long highway trips into remote territory, planning ahead matters more —
                            but for the daily round-trips that make up most of <strong>rural life,
                            range</strong> is rarely the limiting factor it&apos;s made out to be.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            <Link
                                href="https://www.autotrader.ca/editorial/car-tech/what-it-s-like-to-live-with-an-ev-in-rural-canada/"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                color: 'inherit',
                                textDecoration: 'underline',
                                fontStyle: 'italic'
                                }}
                            >
                                What It&apos;s Like to Live With an EV in Rural Canada
                            </Link>
                        </Typography>

                        <Typography variant="body2">
                            <Link
                                href="https://www.goauto.ca/tools-resources/electric-road-trips-can-you-really-take-an-ev-on-a-long-drive-2"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'inherit',
                                    textDecoration: 'underline',
                                    fontStyle: 'italic'
                                }}
                            >
                                Electric Road Trips: Can You Really Take an EV on a Long Drive?
                            </Link>
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                <Accordion
                    disableGutters
                    elevation={0}
                    sx={{
                        bgcolor: 'white',
                        borderRadius: '8px !important',
                        '&:before': { display: 'none' }
                    }}
                >
                    <AccordionSummary
                        expandIcon={<KeyboardArrowUpIcon />}
                        sx={{ px: 2, fontWeight: 'bold', color: '#1b4332' }}
                    >
                        Cold Canadian winters greatly reduce an EV&apos;s range.
                    </AccordionSummary>

                    <AccordionDetails sx={{ px: 2, pb: 3 }}>
                        <Typography variant="body2" sx={{ mb: 2, fontStyle: 'italic' }}>
                            <strong>Cold weather</strong> does affect range, but probably not as much as you&apos;ve heard.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            <strong>Cold weather</strong> does reduce an EV&apos;s range — this is real,
                            and it&apos;s fair to acknowledge it. But the effect is often overstated.
                            At 0°C an EV has around 80% of its range. At -15°C the range can drop to as
                            low as 60%. So a vehicle with 400km of range would only get about 240 km,
                            still enough for most day-to-day driving.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            Some modern models of ZEVs have better than average range in{" "}
                            <strong>cold weather</strong> using improved battery heating methods.
                            Check the links below for data for specific models.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            Fortunately, when EVs are plugged in and charging, they can{" "}
                            <strong>pre-heat the battery</strong> so that it&apos;s warm enough to not
                            have as drastic a range loss.
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            <Link
                                href="https://sustainablebiz.ca/evs-lose-up-to-39-of-range-in-cold-weather-tests-caa"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'inherit',
                                    textDecoration: 'underline',
                                    fontStyle: 'italic'
                                }}
                            >
                                CAA Winter EV Range Test
                            </Link>
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            <Link
                                href="https://recharged.com/articles/ev-winter-range-loss-by-model"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'inherit',
                                    textDecoration: 'underline',
                                    fontStyle: 'italic'
                                }}
                            >
                                EV Winter Range Loss by Model: Real Data, Tables & Buying Tips
                            </Link>
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            <Link
                                href="https://www.recurrentauto.com/research/winter-ev-range-loss"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'inherit',
                                    textDecoration: 'underline',
                                    fontStyle: 'italic'
                                }}
                            >
                                Best EV for Winter &amp; Cold Weather Range
                            </Link>
                        </Typography>

                        <Typography variant="body2">
                            <Link
                                href="https://www.geotab.com/blog/ev-range/"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'inherit',
                                    textDecoration: 'underline',
                                    fontStyle: 'italic'
                                }}
                            >
                                Top EV Range Factors
                            </Link>
                        </Typography>
                    </AccordionDetails>
                </Accordion>
            </Stack>

            {/* Compare Card + Cost Calculator */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
                    gap: 3,
                    mb: 3,
                    maxWidth: 760,
                    width: '100%',
                    mx: 'auto',
                }}
            >
                <Card
                    variant="outlined"
                    sx={{
                        borderRadius: 3,
                        borderColor: '#e0e0e0',
                        bgcolor: 'white'
                    }}
                >
                    <CardContent
                        sx={{
                            p: 3,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2
                        }}
                    >
                        <CheckIcon sx={{ color: '#177574' }} />

                        <Box>
                            <Typography
                                variant="subtitle1"
                                fontWeight="bold"
                                sx={{ color: '#1b4332', mb: 0.5 }}
                            >
                                <strong>Compare your own situation</strong>
                            </Typography>

                            <Typography variant="body2">
                                <strong>Choose a vehicle</strong> category, driving profile, and energy prices in the Cost Calculator.
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>

                <Button
                    component={Link}
                    href="/cost-calculator"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                        bgcolor: '#177574',
                        color: 'white',
                        px: 3,
                        py: 1.5,
                        minHeight: 48,
                        alignSelf: 'center',
                        borderRadius: 2,
                        justifyContent: 'space-between',
                        textTransform: 'none',
                        fontWeight: 'bold',
                        boxShadow: 'none',
                        '&:hover': {
                            bgcolor: '#125c5b',
                            boxShadow: 'none'
                        }
                    }}
                >
                    Open Cost Calculator
                </Button>
            </Box>

            {/* Full Costs Explanation */}
            <Button
                component={Link}
                href="/myths-rumors/full-guide"
                endIcon={<ArrowForwardIcon />}
                sx={{
                    bgcolor: '#9fcddb',
                    color: '#1b4332',
                    py: 2,
                    px: 3,
                    mb: 4,
                    width: '100%',
                    maxWidth: 760,
                    mx: 'auto',
                    display: 'flex',
                    borderRadius: 2,
                    justifyContent: 'space-between',
                    textTransform: 'none',
                    fontWeight: 'bold',
                    boxShadow: 'none',
                    '&:hover': {
                        bgcolor: '#8abdc9',
                        boxShadow: 'none'
                    }
                }}
            >
                Read the full costs explanation
            </Button>

            <ChatbotLauncher />
        </Container>
    );
}