import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: "https://0fa86498499dc70cc50a322fefc0ab74@o1176753.ingest.us.sentry.io/4510222579007488",
  // Add Tracing by setting tracesSampleRate
  // We recommend adjusting this value in production
  tracesSampleRate: 1.0,
});
