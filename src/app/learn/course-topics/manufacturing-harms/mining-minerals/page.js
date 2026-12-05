"use client";

import {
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

export default function MiningMineralsPage() {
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
        {/* Breadcrumbs */}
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
          <strong>Myth 1.1 · 3 min read</strong>
        </Typography>

        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            color: "#1b4332",
            mb: 3
          }}
        >
          Mining Minerals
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
            <strong>Battery mineral mining</strong> has real costs, but they are
            far smaller than those of fossil fuel extraction, and the industry
            is improving.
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
          Mining <strong>lithium and cobalt</strong> for EV batteries causes
          severe environmental and human harm.
        </Typography>

        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#1b4332", mb: 1 }}
        >
          <strong>The Reality</strong>
        </Typography>

        <Typography sx={{ color: "#1b4332", mb: 3 }}>
          The <strong>battery mining footprint</strong> is real, but it is a
          small fraction of fossil fuel extraction&apos;s, and it is shrinking.
        </Typography>

        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#1b4332", mb: 1 }}
        >
          <strong>What&apos;s Really Happening?</strong>
        </Typography>

        <Typography sx={{ color: "#1b4332", mb: 3 }}>
          The concerns are real, including water <strong>use from lithium</strong> brine
          extraction and human rights problems at some cobalt mines. But battery
          mineral mining&apos;s yearly emissions are a tiny share of the oil
          and gas sector&apos;s global total. The industry is also changing,
          with cobalt-free LFP batteries, direct lithium extraction, and
          Canadian deposits.
        </Typography>

        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#1b4332", mb: 1 }}
        >
          <strong>What This Means For You</strong>
        </Typography>

        <Box
          component="img"
          src="/mining materials.jpg"
          alt="Canadian mining site"
          sx={{
            width: "100%",
            maxWidth: 650,
            display: "block",
            mx: "auto",
            mt: 1
          }}
        />

        <Typography
          variant="caption"
          sx={{
            display: "block",
            textAlign: "center",
            color: "#1b4332",
            mb: 4
          }}
        >
          <strong>Canadian mining site</strong>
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
            <strong>Battery mining emissions</strong> are tiny compared with oil and gas extraction
          </li>
          <li>
            Many new <strong>EVs use cobalt-free</strong> LFP batteries
          </li>
          <li>
            <strong>Direct lithium extraction</strong> uses far less water
          </li>
          <li>
            Canada mines <strong>under strict environmental</strong> and consultation standards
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
            OPP/NRR — Does Mining for Batteries Erase the Climate Benefits of
            EVs?
          </li>
          <li>
            Duke EDGE — How Sustainable Is Lithium Mining?
          </li>
        </Box>

        {/* Navigation buttons */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr"
            },
            gap: 2
          }}
        >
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
            href="/learn/course-topics/manufacturing-harms/vehicle-production-impacts"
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