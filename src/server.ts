import app from './app';
import process from 'node:process';

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

const server = app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`SerpApi-only server running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  server.close(() => {
    // eslint-disable-next-line no-console
    console.log('Server closed on SIGTERM');
  });
});
