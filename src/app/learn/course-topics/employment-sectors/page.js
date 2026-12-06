"use client";

import {
  ArrowForward as ArrowForwardIcon
} from "@mui/icons-material";

import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  Stack,
  Typography
} from "@mui/material";

import Link from "next/link";
import ChatbotLauncher from "../../../../components/features/chatbot/ChatbotLauncher";

export default function EmploymentSectorsPage() {
  return (
    <Box
      sx={{
        bgcolor: "#dfeef3",
        width: "100%",
        flex: 1
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          pt: { xs: 4, md: 6 },
          pb: 10
        }}
      >
        <Breadcrumbs
          separator="/"
          aria-label="breadcrumb"
          sx={{
            mb: 4,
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
            href="/learn/course-topics"
            style={{
              color: "#177574",
              textDecoration: "none"
            }}
          >
            Course Topics
          </Link>
        </Breadcrumbs>

        <Typography
          variant="body1"
          fontWeight="bold"
          sx={{
            color: "#177574",
            mb: 2
          }}
        >
          <strong>Topic 6 of 6</strong>
        </Typography>

        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            color: "#1b4332",
            mb: 2
          }}
        >
          Employment Sectors
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#1b4332",
            maxWidth: 900,
            mb: 6
          }}
        >
          Addresses how the shift to EVs affects workers in <strong>oil and gas,</strong> auto manufacturing, and related trades, covering the actual risks, the skills that carry over, and the new jobs emerging.
        </Typography>

        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{
            color: "#1b4332",
            mb: 2
          }}
        >
          <strong>Myths in this topic</strong>
        </Typography>

        <Stack spacing={2} sx={{ maxWidth: 850 }}>
          {[
            "6.1 Declining Oil and Gas Sector",
            "6.2 Automotive Industry Disruptions",
            "6.3 Support Sectors Affected"
          ].map((myth) => (
            <Box
              key={myth}
              sx={{
                border: "1px solid #c8d2d6",
                borderRadius: 3,
                px: 2.5,
                py: 2,
                color: "#1b4332",
                fontWeight: "bold"
              }}
            >
              {myth}
            </Box>
          ))}
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr"
            },
            gap: 3,
            maxWidth: 850,
            mt: 8
          }}
        >
          <Button
            component={Link}
            href="/learn/course-topics"
            endIcon={<ArrowForwardIcon />}
            sx={{
              bgcolor: "#9fcddb",
              color: "#1b4332",
              py: 2,
              px: 2,
              justifyContent: "space-between",
              textTransform: "none",
              fontWeight: "bold",
              "&:hover": {
                bgcolor: "#8abdc9"
              }
            }}
          >
            All topics
          </Button>

          <Button
            endIcon={<ArrowForwardIcon />}
            sx={{
              bgcolor: "#177574",
              color: "white",
              py: 2,
              px: 2,
              justifyContent: "space-between",
              textTransform: "none",
              fontWeight: "bold",
              "&:hover": {
                bgcolor: "#125c5b"
              }
            }}
          >
            Begin topic
          </Button>
        </Box>

        <ChatbotLauncher />
      </Container>
    </Box>
  );
}