import React, { useState } from "react";
import {
  Container, TextField, Button, Typography, Box
} from "@mui/material";
import { generateShortCode, isValidUrl, logEvent } from "../utils/helpers";

const ShortenerPage = () => {
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [shortUrl, setShortUrl] = useState(null);

  const handleSubmit = () => {
    if (!isValidUrl(url)) {
      logEvent("error", "handler", "Invalid URL");
      alert("Invalid URL");
      return;
    }

    let code = customCode || generateShortCode();
    if (!/^[a-zA-Z0-9]{3,}$/.test(code)) {
      alert("Shortcode must be alphanumeric and 3+ characters");
      return;
    }

    const now = new Date();
    const minutes = parseInt(validity) || 30;
    const expiresAt = new Date(now.getTime() + minutes * 60000);

    const data = {
      longUrl: url,
      createdAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
      custom: !!customCode,
      clicks: []
    };

    localStorage.setItem(code, JSON.stringify(data));
    setShortUrl(`${window.location.origin}/${code}`);
    logEvent("info", "handler", "Short URL created successfully");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        URL Shortener
      </Typography>
      <TextField
        fullWidth
        label="Long URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        sx={{ mb: 2 }}
      />
      <TextField
        fullWidth
        label="Validity (minutes)"
        type="number"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
        sx={{ mb: 2 }}
      />
      <TextField
        fullWidth
        label="Custom Shortcode (optional)"
        value={customCode}
        onChange={(e) => setCustomCode(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Button variant="contained" onClick={handleSubmit}>
        Shorten
      </Button>

      {shortUrl && (
        <Box mt={3}>
          <Typography variant="h6">Short URL:</Typography>
          <Typography>{shortUrl}</Typography>
        </Box>
      )}
    </Container>
  );
};

export default ShortenerPage;
