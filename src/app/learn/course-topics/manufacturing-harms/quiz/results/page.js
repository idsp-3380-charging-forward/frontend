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
import { useEffect, useState } from "react";
import ChatbotLauncher from "../../../../../../components/features/chatbot/ChatbotLauncher";

export default function ManufacturingHarmsQuizResultsPage() {
  const correctAnswers = {
    1: "B) LFP",
    2: "C) Strict environmental standards and Indigenous consultation requirements",
    3: "C) About 24,000 km",
    4: "C) About 83% of electricity comes from non-emitting sources",
    5: "C) 66–74% lower",
    6: "B) Catalytic converters"
  };

  const review = [
    {
      number: 1,
      correctAnswer: "B) LFP"
    },
    {
      number: 2,
      correctAnswer:
        "C) Strict environmental standards and Indigenous consultation requirements"
    },
    {
      number: 3,
      correctAnswer: "C) About 24,000 km",
      explanation:
        "The manufacturing carbon debt is typically repaid after about 24,000 km of driving."
    },
    {
      number: 4,
      correctAnswer:
        "C) About 83% of electricity comes from non-emitting sources"
    },
    {
      number: 5,
      correctAnswer: "C) 66–74% lower"
    },
    {
      number: 6,
      correctAnswer: "B) Catalytic converters"
    }
  ];

  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);

  useEffect(() => {
    const savedAnswers = JSON.parse(
      sessionStorage.getItem("manufacturingHarmsQuizAnswers") || "{}"
    );

    setAnswers(savedAnswers);

    let total = 0;

    Object.keys(correctAnswers).forEach((questionNumber) => {
      if (
        savedAnswers[questionNumber] === correctAnswers[questionNumber]
      ) {
        total++;
      }
    });

    setScore(total);
  }, []);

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
          <strong>Topic 1 of 6 · Quiz results</strong>
        </Typography>

        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            color: "#1b4332",
            mb: 1
          }}
        >
          Quiz results
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#1b4332",
            mb: 3
          }}
        >
          Manufacturing Harms
        </Typography>

        <Box
          sx={{
            bgcolor: "#9fcddb",
            borderRadius: 3,
            p: 3,
            mb: 4
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              color: "#1b4332",
              mb: 1
            }}
          >
            {score} of 6 correct
          </Typography>

          <Typography sx={{ color: "#1b4332" }}>
            You&apos;ve completed Topic 1.{" "} <strong>Review your answers</strong> below, or retake the quiz to try again.
          </Typography>
        </Box>

        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{
            color: "#1b4332",
            mb: 2
          }}
        >
          <strong>Answer review</strong>
        </Typography>

        {review.map((result) => {
          const userAnswer = answers[result.number];
          const isCorrect = userAnswer === result.correctAnswer;

          return (
            <Box
              key={result.number}
              sx={{
                bgcolor: isCorrect ? "white" : "#9fcddb",
                borderRadius: 3,
                p: 2.5,
                mb: 1.5
              }}
            >
              <Typography
                fontWeight="bold"
                sx={{
                  color: "#1b4332",
                  mb: 1
                }}
              >
                <strong>Question {result.number} ·{" "} {isCorrect ? "Correct" : "Incorrect"}</strong>
              </Typography>

              {isCorrect ? (
                <Typography sx={{ color: "#1b4332" }}>
                  {userAnswer}
                </Typography>
              ) : (
                <>
                  <Typography
                    sx={{
                      color: "#1b4332",
                      mb: 0.5
                    }}
                  >
                    Your answer: {userAnswer || "No answer"}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#1b4332",
                      mb: result.explanation ? 0.5 : 0
                    }}
                  >
                    Correct answer: {result.correctAnswer}
                  </Typography>

                  {result.explanation && (
                    <Typography sx={{ color: "#1b4332" }}>
                      {result.explanation}
                    </Typography>
                  )}
                </>
              )}
            </Box>
          );
        })}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr"
            },
            gap: 2,
            mt: 3
          }}
        >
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
            Retake Quiz
          </Button>

          <Button
            component={Link}
            href="/learn/course-topics"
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
            All topics
          </Button>
        </Box>

        <ChatbotLauncher />
      </Container>
    </Box>
  );
}