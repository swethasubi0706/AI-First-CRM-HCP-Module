import { useState } from "react";
import api from "../api/api";

import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  Paper,
  CircularProgress,
} from "@mui/material";

export default function AIChat({ onDataExtracted }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "👋 Hello! I'm your AI Assistant. Describe your HCP interaction and I'll help summarize it.",
    },
  ]);

  const handleSend = async () => {
    if (!prompt.trim()) return;

    const userMessage = {
      role: "user",
      text: prompt,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await api.post("/ai/log", {
        message: prompt,
      });
      console.log("AI RESPONSE:", response.data);

      const aiMessage = {
        role: "assistant",
        text: response.data.message,
      };

      setMessages((prev) => [...prev, aiMessage]);

      if (onDataExtracted) {
        onDataExtracted(response.data.data);
      }

      setPrompt("");
    } catch (error) {
      console.error(error);

      alert(JSON.stringify(error.response?.data || error.message));

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "❌ Failed to connect to AI.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <Card
      elevation={3}
      sx={{
        borderRadius: 2,
        height: "100%",
      }}
    >
      <CardContent>
        <Typography
          variant="h5"
          align="center"
          fontWeight="bold"
          gutterBottom
        >
          AI Assistant
        </Typography>

        <Paper
          variant="outlined"
          sx={{
            height: 360,
            overflowY: "auto",
            p: 2,
            mb: 2,
            bgcolor: "#fafafa",
          }}
        >
          {messages.map((msg, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent:
                  msg.role === "user" ? "flex-end" : "flex-start",
                mb: 2,
              }}
            >
              <Box
                sx={{
                  bgcolor: msg.role === "user" ? "#1976d2" : "#e0e0e0",
                  color: msg.role === "user" ? "white" : "black",
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  maxWidth: "80%",
                  whiteSpace: "pre-line",
                }}
              >
                {msg.text}
              </Box>
            </Box>
          ))}

          {loading && (
            <Box display="flex" justifyContent="center">
              <CircularProgress size={28} />
            </Box>
          )}
        </Paper>

        <TextField
          fullWidth
          multiline
          rows={4}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your HCP interaction..."
        />

        <Box mt={2}>
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSend}
            disabled={loading}
          >
            {loading ? "Thinking..." : "Log with AI"}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}