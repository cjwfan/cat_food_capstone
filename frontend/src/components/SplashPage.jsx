import { Button, CircularProgress, Stack, Typography } from "@mui/material";

function SplashPage({ error, wakeServer }) {
  return (
    <main className="splash-page">
      <Stack spacing={2} alignItems="center">
        <CircularProgress />
        <Typography variant="h4" component="h1">
          Waking up Purrfect Menu
        </Typography>
        <Typography>
          The backend may need a moment before the feeding records load.
        </Typography>
        {error && <p className="error-message">{error}</p>}
        {error && (
          <Button variant="contained" onClick={wakeServer}>
            Try Again
          </Button>
        )}
      </Stack>
    </main>
  );
}

export default SplashPage;
