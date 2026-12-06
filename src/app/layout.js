import Footer from "../components/common/Footer";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import Header from "../components/common/Header";
import "./globals.css";
import ChatbotLauncher from "../components/features/chatbot/ChatbotLauncher";

export const metadata = {
    title: "Charging Forward",
    description:
        "Zero-emission vehicles (ZEVs) learning hub",
};

export default function RootLayout({ children }) {
    return (
        <html
            lang='en'
            suppressHydrationWarning>
            <body
                suppressHydrationWarning
                style={{
                    margin: 0,
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                }}>
                <AppRouterCacheProvider>
                    <Header />
                    <main
                        style={{
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                        }}>
                        {children}
                    </main>
                    <ChatbotLauncher />
                    <Footer />
                </AppRouterCacheProvider>
            </body>
        </html>
    );
}
