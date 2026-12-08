"use client";

import {
  ArrowForward as ArrowForwardIcon
} from "@mui/icons-material";

import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Container,
  Typography
} from "@mui/material";

import Link from "next/link";
import ChatbotLauncher from "../../../components/features/chatbot/ChatbotLauncher";

export default function CourseTopicsPage() {
  const topics = [
    {
      number: "01",
      title: "Manufacturing Harms",
      description: "Mining minerals · Vehicle production · Comparisons to ICE",
      meta: "3 myths · 7 min",
      href: "/learn/course-topics/manufacturing-harms"
    },
    {
      number: "02",
      title: "Lack of Power or Energy",
      description: "Do we have enough? · Cost of power rising · AI data centres",
      meta: "3 myths · 8 min",
      href: "/learn/course-topics/lack-of-power-or-energy"
    },
    {
      number: "03",
      title: "Depreciation",
      description: "High upfront cost · Lack of incentives · Easy write-off · Battery condition",
      meta: "4 myths · 11 min",
      href: "/learn/course-topics/depreciation"
    },
    {
      number: "04",
      title: "Battery Degradation",
      description: "Battery lifespan · Replacement costs · Long-term data · Recycling",
      meta: "4 myths · 11 min",
      href: "/learn/course-topics/battery-degradation"
    },
    {
      number: "05",
      title: "Extreme Climate Operation",
      description: "Effects on battery · Charging times · Preconditioning · Winter traction",
      meta: "4 myths · 11 min",
      href: "/learn/course-topics/extreme-climate-operation"
    },
    {
      number: "06",
      title: "Employment Sectors",
      description: "Declining oil & gas · Automotive disruption · Support sectors affected",
      meta: "3 myths · 9 min",
      href: "/learn/course-topics/employment-sectors"
    }
  ];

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
        {/* Breadcrumbs */}
        <Breadcrumbs
          separator="/"
          aria-label="breadcrumb"
          sx={{
            mb: 5,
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

          <Typography
            sx={{
              fontWeight: "bold",
              color: "#1b4332"
            }}
          >
            Course Topics
          </Typography>
        </Breadcrumbs>

        {/* Course Topics heading + image */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 3,
            mb: 5
          }}
        >
          <Box
            component="img"
            src="/vectors/ZEVs101.svg"
            alt="Course Topics"
            sx={{
              width: 130,
              height: "auto"
            }}
          />

          <Box>
            <Typography
              variant="h3"
              sx={{
                fontWeight: "bold",
                color: "#1b4332",
                mb: 1
              }}
            >
              Course Topics
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "#1b4332"
              }}
            >
              Choose a topic to explore. Each topic includes 2 to 4 myths and a short quiz.
            </Typography>
          </Box>
        </Box>

        {/* Topic Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)"
            },
            gap: 3
          }}
        >
          {topics.map((topic) => (
            <Card
              key={topic.number}
              variant="outlined"
              sx={{
                borderRadius: 4,
                bgcolor: "transparent",
                minHeight: 260,
                display: "flex"
              }}
            >
              <CardContent
                sx={{
                  p: 3,
                  display: "flex",
                  flexDirection: "column",
                  width: "100%"
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  sx={{
                    color: "#1b4332",
                    mb: 4
                  }}
                >
                  {topic.number} {topic.title}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "#1b4332",
                    mb: 4
                  }}
                >
                  {topic.description}
                </Typography>

                <Typography
                  variant="body2"
                  fontWeight="bold"
                  sx={{
                    color: "#177574",
                    mb: 3
                  }}
                >
                  {topic.meta}
                </Typography>

                <Button
                  component={Link}
                  href={topic.href}
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    mt: "auto",
                    p: 0,
                    justifyContent: "flex-start",
                    color: "#177574",
                    textTransform: "none",
                    fontWeight: "bold",
                    "&:hover": {
                      bgcolor: "transparent",
                      textDecoration: "underline"
                    }
                  }}
                >
                  Explore topic
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>

        <ChatbotLauncher />
      </Container>
    </Box>
  );
}