import { Routes, Route } from "react-router-dom";
import { Box, Container } from "@mui/material";

import { ChatPage } from "@pages/chat-page";
import { ProfilePage } from "@pages/profile-page";
import { AuthPage } from "@pages/auth-page";
import { Header } from "@widgets/header";
import { ProtectedRoute } from "@features/protected-route";

export function App() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header />

      <Container
        component="main"
        sx={{
          flexGrow: 1,
          display: "flex",
          overflow: "hidden",
          p: 0,
        }}
      >
        <Routes>
          {/* Публичные маршруты */}
          <Route path="/auth" element={<AuthPage />} />

          {/* Защищенные маршруты */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<ChatPage />} />
            <Route path="/chat/:chatId" element={<ChatPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </Container>
    </Box>
  );
}
