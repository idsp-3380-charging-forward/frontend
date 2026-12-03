"use client";

import { Fab } from "@mui/material";
import { useState } from "react";
import ChatbotPanel from "./ChatbotPanel";
import Image from "next/image";

export default function ChatbotLauncher() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {!isOpen && (
                <Fab
                    onClick={() => setIsOpen(true)}
                    aria-label="Open Joules chatbot"
                    sx={{
                        position: "fixed",
                        bottom: { xs: 16, sm: 100 },
                        right: { xs: 16, sm: 100 },
                        width: { xs: 90, sm: 140 },
                        height: { xs: 90, sm: 140 },
                        minHeight: { xs: 90, sm: 140 },
                        p: 0,
                        bgcolor: "transparent",
                        boxShadow: "none",
                        "&:hover": {
                            bgcolor: "transparent",
                            boxShadow: "none"
                        },
                        zIndex: 1000
                    }}
                >
                    <Image
                        src="/vectors/JulesTheOtterChatIcon.svg"
                        alt="Joules chatbot"
                        width={140}
                        height={140}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain"
                        }}
                    />
                </Fab>
            )}
            {isOpen && <ChatbotPanel onClose={() => setIsOpen(false)} />}
        </>
    );
}