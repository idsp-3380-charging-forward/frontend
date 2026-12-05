"use client";

import {
    ArrowForward as ArrowForwardIcon,
    CloseFullscreen as CloseFullscreenIcon,
    Close as CloseIcon,
    OpenInFull as OpenInFullIcon,
    SentimentSatisfiedAlt as SentimentSatisfiedAltIcon,
} from "@mui/icons-material";
import {
    Box,
    Button,
    Dialog,
    DialogContent,
    IconButton,
    InputAdornment,
    OutlinedInput,
    Paper,
    Typography,
} from "@mui/material";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function InputArea({ message, setMessage, isExpanded, onSend, isLoading }) {
    function handleSubmit(event) {
        event.preventDefault();

        if (!message.trim() || isLoading) {
            return;
        }

        onSend(message);
    }

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                mt: "auto",
                pt: 2,
                pb: isExpanded ? 1 : 0,
                width: "100%",
            }}>
            <OutlinedInput
                fullWidth
                placeholder="Type your EV question..."
                value={message}
                disabled={isLoading}
                onChange={(e) => setMessage(e.target.value)}
                endAdornment={
                    <InputAdornment position="end">
                        <IconButton
                            type="submit"
                            disabled={isLoading || !message.trim()}
                            sx={{
                                bgcolor: "#177574",
                                color: "white",
                                "&:hover": {
                                    bgcolor: "#125c5b",
                                },
                                width: 38,
                                height: 38,
                                borderRadius: 2,
                            }}>
                            <ArrowForwardIcon sx={{ fontSize: 21 }} />
                        </IconButton>
                    </InputAdornment>
                }
                sx={{
                    borderRadius: 4,
                    bgcolor: "white",
                    pr: 1,
                    border: "1px solid #e0e0e0",
                    "& fieldset": {
                        border: "none",
                    },
                }}
            />
        </Box>
    );
}

export default function ChatbotPanel({ onClose }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    async function handleSend(text) {
        const trimmedMessage = text.trim();

        if (!trimmedMessage || isLoading) {
            return;
        }

        const userMessage = {
            sender: "user",
            text: trimmedMessage,
        };

        const updatedMessages = [...messages, userMessage];

        setMessages(updatedMessages);
        setMessage("");
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    messages: updatedMessages,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "Unable to get chatbot response.",
                );
            }

            setMessages((currentMessages) => [
                ...currentMessages,
                {
                    sender: "bot",
                    text: data.reply,
                },
            ]);
        } catch (error) {
            console.error("Chatbot error:", error);

            setMessages((currentMessages) => [
                ...currentMessages,
                {
                    sender: "bot",
                    text: "Sorry, I’m having trouble responding right now. Please try again.",
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    }

    const topics = [
        "What's a ZEV?",
        "How can I charge an EV?",
        "How do costs compare?",
    ];

    const Header = () => (
        <Box
            sx={{
                bgcolor: "#1b4332",
                color: "white",
                display: "flex",
                alignItems: "center",
                p: 1.5,
                borderTopLeftRadius: isExpanded ? 0 : 16,
                borderTopRightRadius: isExpanded ? 0 : 16,
            }}>
            {isExpanded ?
                <Button
                    onClick={() => setIsExpanded(false)}
                    startIcon={<CloseFullscreenIcon />}
                    sx={{
                        bgcolor: "#9fcddb",
                        color: "#1b4332",
                        textTransform: "none",
                        fontWeight: "bold",
                        borderRadius: 3,
                        px: 2.5,
                        py: 1,
                        mr: 2,
                        "&:hover": {
                            bgcolor: "#8abdc9",
                        },
                    }}>
                    Minimise
                </Button>
            :   <IconButton
                    size="small"
                    onClick={() => setIsExpanded(true)}
                    sx={{
                        color: "white",
                        bgcolor: "rgba(255,255,255,0.2)",
                        borderRadius: 2,
                        mr: 2,
                    }}>
                    <OpenInFullIcon fontSize="small" />
                </IconButton>
            }

            <Box sx={{ flexGrow: 1 }}>
                <Typography fontWeight="bold">
                    <strong>Ask Joules the Otter</strong>
                </Typography>

                {isExpanded && (
                    <Typography
                        variant="caption"
                        sx={{
                            color: "white",
                        }}>
                        Personalized EV Assistant
                    </Typography>
                )}
            </Box>

            <IconButton
                onClick={onClose}
                sx={{
                    bgcolor: "#9fcddb",
                    color: "#1b4332",
                    "&:hover": {
                        bgcolor: "#8abdc9",
                    },
                    width: 54,
                    height: 54,
                    borderRadius: 3,
                }}>
                <CloseIcon />
            </IconButton>
        </Box>
    );

    if (isExpanded) {
        return (
            <Dialog
                open
                fullScreen
                sx={{
                    "& .MuiDialog-paper": {
                        bgcolor: "#dfeef3",
                    },
                }}>
                <Header />

                <DialogContent
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        pt: { xs: 4, md: 8 },
                        px: { xs: 2, md: 4 },
                    }}>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            width: "100%",
                            maxWidth: 1200,
                        }}>
                        {/* LEFT SIDE */}
                        <Box
                            sx={{
                                width: "100%",
                                maxWidth: 900,
                            }}>
                            <Typography
                                variant="h4"
                                fontWeight="bold"
                                sx={{
                                    mb: 4,
                                    color: "#1b4332",
                                }}>
                                <strong>What would you like to know?</strong>
                            </Typography>

                            <Box
                                sx={{
                                    bgcolor: "white",
                                    borderRadius: 4,
                                    p: 4,
                                    mb: 4,
                                }}>
                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    sx={{
                                        color: "#1b4332",
                                        mb: 1,
                                    }}>
                                    <strong>
                                        Can’t find the answers you are looking
                                        for?
                                    </strong>
                                </Typography>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: "#1b4332",
                                    }}>
                                    Ask Joules our EV expert to get unbiased
                                    answers for any of your{" "}
                                    <strong>niche questions.</strong>
                                </Typography>
                            </Box>

                            <Typography
                                variant="body2"
                                fontWeight="bold"
                                sx={{
                                    display: "block",
                                    mb: 2,
                                    color: "#1b4332",
                                    fontSize: "1rem",
                                }}>
                                <strong>Choose a topic to get started</strong>
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 1.5,
                                    mb: 6,
                                }}>
                                {topics.map((topic) => (
                                    <Button
                                        key={topic}
                                        onClick={() => handleSend(topic)}
                                        variant="outlined"
                                        endIcon={
                                            <ArrowForwardIcon
                                                sx={{
                                                    color: "#1b4332",
                                                }}
                                            />
                                        }
                                        sx={{
                                            justifyContent: "space-between",
                                            color: "#1b4332",
                                            borderColor: "#e0e0e0",
                                            bgcolor: "white",
                                            py: 1.5,
                                            px: 3,
                                            borderRadius: 2,
                                            textTransform: "none",
                                            "&:hover": {
                                                bgcolor: "#f5f5f5",
                                                borderColor: "#d0d0d0",
                                            },
                                        }}>
                                        {topic}
                                    </Button>
                                ))}
                            </Box>

                            {messages.map((item, index) => (
                                <Box key={`${item.sender}-${index}`}>
                                    <Typography
                                        component="span"
                                        fontWeight="bold">
                                        {item.sender === "user" ?
                                            "You: "
                                        :   "Bot: "}
                                    </Typography>

                                    {item.sender === "bot" ?
                                        <ReactMarkdown
                                            remarkPlugins={[remarkGfm]}>
                                            {item.text}
                                        </ReactMarkdown>
                                    :   <Typography component="span">
                                            {item.text}
                                        </Typography>
                                    }
                                </Box>
                            ))}

                            {isLoading && <Typography>Thinking...</Typography>}

                            <InputArea
                                message={message}
                                setMessage={setMessage}
                                isExpanded={isExpanded}
                                onSend={handleSend}
                                isLoading={isLoading}
                            />
                        </Box>

                        {/* RIGHT SIDE - JOULES */}
                        <Box
                            component="img"
                            src="/vectors/jules fullBody.svg"
                            alt="Joules the Otter"
                            sx={{
                                width: 320,
                                height: "auto",
                                display: { xs: "none", md: "block" },
                                transform: "scaleX(-1)",
                                position: "relative",
                                top: 60,
                            }}
                        />
                    </Box>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Paper
            elevation={6}
            sx={{
                position: "fixed",
                bottom: 24,
                right: 24,
                width: { xs: "calc(100% - 48px)", sm: 380 },
                height: 650,
                borderRadius: 4,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                zIndex: 1100,
                bgcolor: "#9fcddb",
            }}>
            <Header />
            <Box
                sx={{
                    p: 3,
                    display: "flex",
                    flexDirection: "column",
                    flexGrow: 1,
                    minHeight: 0,
                    overflowX: "hidden",
                    overflowY: messages.length > 0 ? "auto" : "hidden",
                    position: "relative",
                }}>
                <Box
                    component="img"
                    src="/vectors/jules fullBody.svg"
                    alt="Joules the Otter"
                    sx={{
                        position: "absolute",
                        right: -180,
                        top: 75,
                        width: 355,
                        height: "auto",
                        transform: "scaleX(-1)",
                        zIndex: 0,
                    }}
                />
                <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{
                        color: "#1b4332",
                        mb: 3,
                        position: "relative",
                        zIndex: 2,
                    }}>
                    <strong>Need your EV questions answered?</strong>
                </Typography>
                <Typography
                    variant="body1"
                    sx={{
                        color: "#1b4332",
                        width: "55%",
                        mb: 7,
                        position: "relative",
                        zIndex: 2,
                    }}>
                    Ask Joules our EV expert to get unbiased answers for any of
                    your <strong>niche questions.</strong>
                </Typography>
                <Typography
                    variant="caption"
                    sx={{ display: "block", mb: 2, color: "#1b4332" }}>
                    <strong>Choose a topic to get started</strong>
                </Typography>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 1,
                        mb: 3,
                    }}>
                    {topics.map((topic) => (
                        <Button
                            key={topic}
                            onClick={() => handleSend(topic)}
                            variant="contained"
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                justifyContent: "space-between",
                                bgcolor: "white",
                                color: "#1b4332",
                                py: 1.5,
                                px: 2,
                                borderRadius: 2,
                                textTransform: "none",
                                boxShadow: "none",
                                position: "relative",
                                zIndex: 2,
                                "&:hover": {
                                    bgcolor: "#f5f5f5",
                                    boxShadow: "none",
                                },
                            }}>
                            {topic}
                        </Button>
                    ))}
                </Box>
                {messages.map((item, index) => (
                    <Box key={`${item.sender}-${index}`}>
                        <Typography
                            component="span"
                            fontWeight="bold">
                            {item.sender === "user" ? "You: " : "Bot: "}
                        </Typography>

                        {item.sender === "bot" ?
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {item.text}
                            </ReactMarkdown>
                        :   <Typography component="span">
                                {item.text}
                            </Typography>
                        }
                    </Box>
                ))}
                {isLoading && <Typography>Thinking...</Typography>}
                <InputArea
                    message={message}
                    setMessage={setMessage}
                    isExpanded={isExpanded}
                    onSend={handleSend}
                    isLoading={isLoading}
                />
            </Box>
        </Paper>
    );
}
