import React from "react";
import { Container, Typography, Box, Divider } from "@mui/material";

const StatisticsPage = () => {
  const keys = Object.keys(localStorage);
  const entries = keys.map((key) => ({
    code: key,
    ...JSON.parse(localStorage.getItem(key))
  }));

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        URL Statistics
      </Typography>
      {entries.map((entry) => (
        <Box key={entry.code} mb={3}>
          <Typography variant="h6">Short URL: /{entry.code}</Typography>
          <Typography>Original: {entry.longUrl}</Typography>
          <Typography>Created: {entry.createdAt}</Typography>
          <Typography>Expires: {entry.expiresAt}</Typography>
          <Typography>Clicks: {entry.clicks.length}</Typography>
          {entry.clicks.map((click, idx) => (
            <Box key={idx} pl={2}>
              <Typography variant="body2">
                {click.timestamp} - {click.source} - {click.location}
              </Typography>
            </Box>
          ))}
          <Divider sx={{ my: 2 }} />
        </Box>
      ))}
    </Container>
  );
};

export default StatisticsPage;
