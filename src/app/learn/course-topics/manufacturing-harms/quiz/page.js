"use client";

import {
  ArrowForward as ArrowForwardIcon
} from "@mui/icons-material";

import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography
} from "@mui/material";

import Link from "next/link";
import { useState } from "react";
import ChatbotLauncher from "../../../../../components/features/chatbot/ChatbotLauncher";

export default function ManufacturingHarmsQuizPage() {
  const [answers, setAnswers] = useState({});

  const questions = [
    {
      number: 1,
      question: "Which cobalt-free battery chemistry is used in many new EVs?",
      options: [
        "A) NMC",
        "B) LFP",
        "C) NiMH"
      ]
    },
    {
      number: 2,
      question: "What is an advantage of Canada's domestic lithium and nickel supply?",
      options: [
        "A) Larger deposits that last longer",
        "B) Purer lithium",
        "C) Strict environmental standards and Indigenous consultation requirements"
      ]
    },
    {
      number: 3,
      question:
        "About how far does a 2024 battery-electric sedan need to be driven to pay off its manufacturing carbon debt compared with a gas car?",
      options: [
        "A) About 100,000 km",
        "B) About 50,000 km",
        "C) About 24,000 km"
      ]
    },
    {
      number: 4,
      question: "Why does Canada's electricity grid benefit EV owners?",
      options: [
        "A) Canadians drive conservatively in winter",
        "B) More public chargers per capita",
        "C) About 83% of electricity comes from non-emitting sources"
      ]
    },
    {
      number: 5,
      question:
        "How much lower are the lifecycle greenhouse gas emissions of a 2024 battery-EV in North America compared with a gas vehicle?",
      options: [
        "A) 20–30% lower",
        "B) 40–50% lower",
        "C) 66–74% lower"
      ]
    },
    {
      number: 6,
      question: "Which gas vehicle part requires mining platinum-group metals?",
      options: [
        "A) Cylinder head gaskets",
        "B) Catalytic converters",
        "C) Torque converter"
      ]
    }
  ];

  function handleChange(questionNumber, value) {
    setAnswers({
      ...answers,
      [questionNumber]: value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    sessionStorage.setItem(
      "manufacturingHarmsQuizAnswers",
      JSON.stringify(answers)
    );

    window.location.href =
      "/learn/course-topics/manufacturing-harms/quiz/results";
  }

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
          <strong>Topic 1 of 6 · Quiz</strong>
        </Typography>

        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            color: "#1b4332",
            mb: 1
          }}
        >
          Topic 1 Quiz: Manufacturing Harms
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#1b4332",
            mb: 4
          }}
        >
          Test what you&apos;ve learned. Choose one answer for <strong>each question.</strong>
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          {questions.map((item) => (
            <Box
              key={item.number}
              sx={{
                bgcolor: "white",
                borderRadius: 3,
                p: 3,
                mb: 2
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: "#1b4332",
                  display: "block",
                  mb: 1
                }}
              >
                <strong>Question {item.number} of 6</strong>
              </Typography>

              <Typography
                variant="body1"
                fontWeight="bold"
                sx={{
                  color: "#1b4332",
                  mb: 2
                }}
              >
                <strong>{item.question}</strong>
              </Typography>

              <RadioGroup
                value={answers[item.number] || ""}
                onChange={(event) =>
                  handleChange(item.number, event.target.value)
                }
              >
                {item.options.map((option) => (
                  <FormControlLabel
                    key={option}
                    value={option}
                    control={
                      <Radio
                        sx={{
                          color: "#177574",
                          "&.Mui-checked": {
                            color: "#177574"
                          }
                        }}
                      />
                    }
                    label={option}
                    sx={{
                      color: "#1b4332",
                      mb: 0.5
                    }}
                  />
                ))}
              </RadioGroup>
            </Box>
          ))}

          <Button
            type="submit"
            endIcon={<ArrowForwardIcon />}
            sx={{
              bgcolor: "#177574",
              color: "white",
              width: "100%",
              py: 1.5,
              px: 2,
              justifyContent: "space-between",
              textTransform: "none",
              fontWeight: "bold",
              mt: 1,
              "&:hover": {
                bgcolor: "#125c5b"
              }
            }}
          >
            Submit
          </Button>
        </Box>

        <ChatbotLauncher />
      </Container>
    </Box>
  );
}