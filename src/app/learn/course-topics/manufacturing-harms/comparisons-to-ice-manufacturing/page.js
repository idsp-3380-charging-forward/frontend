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

export default function ComparisonsToICEManufacturingPage() {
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
          <strong>Myth 1.3 · 2 min read</strong>
        </Typography>

        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            color: "#1b4332",
            mb: 3
          }}
        >
          Comparisons to ICE Manufacturing
        </Typography>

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
            Across the whole lifecycle, from mining to disposal, EVs produce about two-thirds to three-quarters{" "} <strong>less greenhouse gas</strong> than comparable gas cars.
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
          Building an EV causes so much more pollution than{" "} <strong>building a gas</strong> car that EVs aren&apos;t cleaner overall.
        </Typography>

        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#1b4332", mb: 1 }}
        >
          <strong>The Reality</strong>
        </Typography>

        <Typography sx={{ color: "#1b4332", mb: 3 }}>
          Lifecycle studies find EVs produce 66–74% less{" "} <strong>total greenhouse gas</strong> over their lifetime than equivalent gas vehicles.
        </Typography>

        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#1b4332", mb: 1 }}
        >
          <strong>What&apos;s Really Happening?</strong>
        </Typography>

        <Typography sx={{ color: "#1b4332", mb: 4 }}>
          An ICCT global lifecycle study compares{" "}
          <strong>combustion and electric</strong> cars across raw materials,
          manufacturing, driving, and disposal.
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
            <strong>Gas car manufacturing</strong> has its own big environmental costs, including mining platinum-group metals for catalytic converters
          </li>

          <li>
            Lifecycle analysis covers{" "} <strong>raw materials, manufacturing</strong>, operation, and disposal
          </li>

          <li>
            In North America, EVs have 66–74%{" "} <strong>lower lifetime emissions</strong> than equivalent gas vehicles
          </li>

          <li>
            <strong>Comparing only manufacturing</strong> ignores decades of burning fuel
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
        </Box>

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
            href="/learn/course-topics/manufacturing-harms/vehicle-production-impacts"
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
            href="/learn/course-topics/manufacturing-harms/quiz"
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
            Take the Quiz
          </Button>
        </Box>

        <ChatbotLauncher />
      </Container>
    </Box>
  );
}