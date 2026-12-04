"use client";

import {
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon
} from "@mui/icons-material";

import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  Typography
} from "@mui/material";

import Link from "next/link";
import ChatbotLauncher from "../../../../../components/features/chatbot/ChatbotLauncher";

export default function VehicleProductionImpactsPage() {
  return (
    <Box
      sx={{
        bgcolor: "#dfeef3",
        width: "100%",
        flex: 1
      }}
    >
      <Container
        maxWidth="md"
        sx={{
          pt: { xs: 4, md: 6 },
          pb: 8
        }}
      >
        <Breadcrumbs
          separator="/"
          aria-label="breadcrumb"
          sx={{
            mb: 3,
            "& .MuiBreadcrumbs-separator": {
              color: "#177574"
            }
          }}
        >
          <Link
            href="/"
            style={{
              color: "#177574",
              textDecoration: "none"
            }}
          >
            Home
          </Link>

          <Link
            href="/learn"
            style={{
              color: "#177574",
              textDecoration: "none"
            }}
          >
            Learn
          </Link>

          <Link
            href="/learn/course-topics/manufacturing-harms"
            style={{
              color: "#177574",
              textDecoration: "none"
            }}
          >
            Manufacturing Harms
          </Link>
        </Breadcrumbs>

        <Typography
          variant="body2"
          fontWeight="bold"
          sx={{
            color: "#1b4332",
            mb: 2
          }}
        >
          <strong>Myth 1.2 · 2 min read</strong>
        </Typography>

        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            color: "#1b4332",
            mb: 3
          }}
        >
          Vehicle Production Impacts
        </Typography>

        {/* Key takeaway */}
        <Box
          sx={{
            bgcolor: "#9fcddb",
            borderRadius: 2,
            p: 3,
            mb: 4
          }}
        >
          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{
              color: "#1b4332",
              mb: 1
            }}
          >
            <strong>Key takeaway</strong>
          </Typography>

          <Typography sx={{ color: "#1b4332" }}>
            EVs have a <strong>higher manufacturing carbon</strong> footprint than gas cars, mostly because of the battery, but they typically make up the gap within about two years of driving and keep saving emissions after that.
          </Typography>
        </Box>

        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#1b4332", mb: 1 }}
        >
          <strong>The Myth</strong>
        </Typography>

        <Typography sx={{ color: "#1b4332", mb: 3 }}>
          <strong>Manufacturing an EV</strong> produces so much carbon that it&apos;s worse for the environment than a gas car before it&apos;s ever driven.
        </Typography>

        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#1b4332", mb: 1 }}
        >
          <strong>The Reality</strong>
        </Typography>

        <Typography sx={{ color: "#1b4332", mb: 3 }}>
          The <strong>extra manufacturing emissions</strong> are real but temporary. Most Canadian drivers recover them in under two years.
        </Typography>

        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#1b4332", mb: 1 }}
        >
          <strong>What&apos;s Really Happening?</strong>
        </Typography>

        <Typography sx={{ color: "#1b4332", mb: 4 }}>
          Lifecycle research from the ICCT and TD Economics <strong>shows the battery</strong> creates an early “carbon debt” that is paid back through cleaner driving, helped by Canada&apos;s mostly clean electricity grid.
        </Typography>

        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#1b4332", mb: 1 }}
        >
          <strong>What We Learned</strong>
        </Typography>

        <Box
          component="ul"
          sx={{
            color: "#1b4332",
            pl: 3,
            mb: 4,
            "& li": {
              mb: 1.5
            }
          }}
        >
          <li>
            EVs start with a larger “carbon debt,”{" "} <strong>mainly from battery</strong> production
          </li>

          <li>
            That debt is typically repaid after about{" "} 24,000 <strong>km of driving,</strong> which most Canadian drivers reach in under two years
          </li>

          <li>
            Canada&apos;s <strong>largely non-emitting electricity</strong> grid speeds up the payoff
          </li>

          <li>
            Every kilometre after the break-even point is a{" "} <strong>real emissions saving</strong>
          </li>
        </Box>

        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#1b4332", mb: 1 }}
        >
          <strong>Evidence & Sources</strong>
        </Typography>

        <Box
          component="ul"
          sx={{
            color: "#177574",
            pl: 3,
            mb: 4,
            "& li": {
              mb: 1.5
            }
          }}
        >
          <li>
            ICCT — Global <strong>Lifecycle GHG Emissions</strong> Comparison
          </li>

          <li>
            TD <strong>Economics — Lifecycle Emissions:</strong> Electric vs.
            Gasoline
          </li>
        </Box>

        {/* Navigation */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)"
            },
            gap: 2
          }}
        >
          <Button
            component={Link}
            href="/learn/course-topics/manufacturing-harms/mining-minerals"
            startIcon={<ArrowBackIcon />}
            sx={{
                bgcolor: "#9fcddb",
                color: "#1b4332",
                py: 1.5,
                px: 2,
                justifyContent: "flex-start",
                gap: 1,
                textTransform: "none",
                fontWeight: "bold",
                "&:hover": {
                    bgcolor: "#8abdc9"
                }
            }}
          >
            Previous Myth
          </Button>

          <Button
            component={Link}
            href="/learn/course-topics/manufacturing-harms"
            endIcon={<ArrowForwardIcon />}
            sx={{
              bgcolor: "#9fcddb",
              color: "#1b4332",
              py: 1.5,
              px: 2,
              justifyContent: "space-between",
              textTransform: "none",
              fontWeight: "bold",
              "&:hover": {
                bgcolor: "#8abdc9"
              }
            }}
          >
            Topic overview
          </Button>

          <Button
            component={Link}
            href="/learn/course-topics/manufacturing-harms/comparisons-to-ice-manufacturing"
            endIcon={<ArrowForwardIcon />}
            sx={{
              bgcolor: "#177574",
              color: "white",
              py: 1.5,
              px: 2,
              justifyContent: "space-between",
              textTransform: "none",
              fontWeight: "bold",
              "&:hover": {
                bgcolor: "#125c5b"
              }
            }}
          >
            Next Myth
          </Button>
        </Box>

        <ChatbotLauncher />
      </Container>
    </Box>
  );
}