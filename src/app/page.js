"use client";

import Link from 'next/link';
import {
  ArrowForward as ArrowForwardIcon,
  CalculateOutlined as CalculateOutlinedIcon,
  CalendarToday as CalendarTodayIcon,
  ElectricCar as ElectricCarIcon,
  EvStationOutlined as EvStationOutlinedIcon,
  HelpOutlined as HelpOutlinedIcon,
  MenuBookOutlined as MenuBookOutlinedIcon,
  PeopleOutlined as PeopleOutlinedIcon
} from '@mui/icons-material';
import { Box, Button, Card, CardContent, Container, Stack, Typography } from '@mui/material';
import ChatbotLauncher from '../components/features/chatbot/ChatbotLauncher';
import Image from "next/image";

export default function Home() {
  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 6 }, pb: 10 }}>
      {/* Hero Section */}
      <Box
        sx={{
          backgroundImage: 'url("/backgrounds/home header.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          borderRadius: 4,
          p: { xs: 3, md: 6 },
          mb: 6,
          minHeight: { xs: 360, md: 430 },
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <Box
          sx={{
            bgcolor: '#236c73',
            color: 'white',
            borderRadius: 4,
            p: { xs: 3, md: 5 },
            maxWidth: 480
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 'bold',
              mb: 2,
              fontSize: { xs: '2rem', md: '2.75rem' }
            }}
          >
            Your journey to driving electric.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 4,
              fontSize: '1.1rem',
              maxWidth: 450,
              opacity: 0.9
            }}
          >
            An open, community-centred learning hub for informed choices about ZEVs and EV charging.
          </Typography>
        </Box>
      </Box>

      {/* One step at a time Section */}
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 3, color: '#1b4332' }}>
        One step at a time
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 3,
          mb: 6
        }}
      >
        <Card
          ariant="outlined"
          sx={{
            borderRadius: 4,
            display: 'flex',
            overflow: 'hidden',
            borderColor: '#d6dde2',
            bgcolor: '#fbfbfb',
          }}
        >
          <Box
            sx={{
              width: 120,
              bgcolor: '#dce6f2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Image
              src="/vectors/ZEVs101.svg"
              alt="ZEVs 101 illustration"
              width={105}
              height={105}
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
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                ZEVs 101
              </Typography>

              <Typography variant="body2" sx={{ mb: 3 }}>
                Understand electric vehicles and explore whether one could work for you.
              </Typography>
            </Box>

            <Button
              component={Link}
              href="/zevs-101"
              endIcon={<ArrowForwardIcon />}
              sx={{
                p: 0,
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
              Explore ZEVs 101
            </Button>
          </CardContent>
        </Card>

        <Card
          variant="outlined"
          sx={{
            borderRadius: 4,
            display: 'flex',
            overflow: 'hidden',
            borderColor: '#d6dde2',
            bgcolor: '#fbfbfb',
          }}
        >
          <Box
            sx={{
              width: 120,
              bgcolor: '#dce6f2',
              display: 'flex',
              alignItems: 'center',
              ustifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Image
              src="/vectors/chargingBasics2.svg"
              alt="Charging Basics illustration"
              width={105}
              height={105}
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
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                Charging Basics
              </Typography>

              <Typography variant="body2" sx={{ mb: 3 }}>
                Get to know charging levels, connectors, and public charging.
              </Typography>
            </Box>

            <Button
              component={Link}
              href="/charging-basics"
              endIcon={<ArrowForwardIcon />}
              sx={{
                p: 0,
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
              Explore Charging Basics
            </Button>
          </CardContent>
        </Card>

        <Card
          variant="outlined"
          sx={{
            borderRadius: 4,
            display: 'flex',
            overflow: 'hidden',
            borderColor: '#d6dde2',
            bgcolor: '#fbfbfb'
          }}
        >
          <Box
            sx={{
              width: 120,
              bgcolor: '#dce6f2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Image
              src="/vectors/costCalc.svg"
              alt="Cost Calculator illustration"
              width={105}
              height={105}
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
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                Cost Calculator
              </Typography>

              <Typography variant="body2" sx={{ mb: 3 }}>
                Compare vehicle types, your driving profile, and energy prices.
              </Typography>
            </Box>

            <Button
              component={Link}
              href="/cost-calculator"
              endIcon={<ArrowForwardIcon />}
              sx={{
                p: 0,
                justifyContent: 'space-between',
                olor: '#177574',
                textTransform: 'none',
                fontWeight: 'bold',
                '&:hover': {
                  bgcolor: 'transparent',
                  textDecoration: 'underline'
                }
              }}
            >
              Explore Cost Calculator
            </Button>
          </CardContent>
        </Card>
      </Box>

      {/* Bottom Section (Keep exploring & Chatbot) */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 3
        }}
      >
        <Box sx={{ bgcolor: '#9fcddb', borderRadius: 4, p: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight="bold" sx={{ color: '#1b4332', mb: 3 }}>
            Keep exploring
          </Typography>
          <Stack spacing={2}>
            <Button
              component={Link}
              href="/myths-rumors"
              endIcon={<HelpOutlinedIcon sx={{ color: '#1b4332' }} />}
              sx={{ bgcolor: 'white', color: 'black', py: 1.5, px: 2, borderRadius: 2, justifyContent: 'space-between', textTransform: 'none', fontWeight: 'medium', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', '&:hover': { bgcolor: '#f5f5f5' } }}
            >
              Myths & Rumors
            </Button>
            <Button
              component={Link}
              href="/events"
              endIcon={<CalendarTodayIcon sx={{ color: '#1b4332' }} />}
              sx={{ bgcolor: 'white', color: 'black', py: 1.5, px: 2, borderRadius: 2, justifyContent: 'space-between', textTransform: 'none', fontWeight: 'medium', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', '&:hover': { bgcolor: '#f5f5f5' } }}
            >
              Events
            </Button>
          </Stack>
        </Box>

        <Box sx={{ bgcolor: '#1b4332', borderRadius: 4, p: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          <Typography variant="h6" fontWeight="bold" sx={{ color: 'white', mb: 2 }}>
            Need your EV questions answered?
          </Typography>
          <Typography variant="body2" sx={{ color: 'white', mb: 4, opacity: 0.9 }}>
            Ask Joules our EV expert to get unbiased answers for any of your niche questions.
          </Typography>
          <Button
            variant="contained"
            sx={{ bgcolor: '#9fcddb', color: '#1b4332', fontWeight: 'bold', py: 1.5, borderRadius: 2, textTransform: 'none', boxShadow: 'none', width: { xs: '70%', md: '55%' }, '&:hover': { bgcolor: '#8abdc9', boxShadow: 'none' } }}
          >
            Ask Joules The EV Assistant
          </Button>
          <Image
            src="/vectors/JulesTheOtterChatIcon.svg"
            alt="Joules the otter"
            width={150}
            height={150}
            style={{
              position: 'absolute',
              right: '-2px',
              bottom: '-8px',
              objectFit: 'contain'
            }}
          />
        </Box>
      </Box>

      <ChatbotLauncher />
    </Container>
  );
}