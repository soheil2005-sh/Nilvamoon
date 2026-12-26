/*
  Passenger / cPanel startup wrapper — NilvaMoon

  cPanel Node.js App needs a startup file in the application root. This
  file loads the Next.js standalone server from .next/standalone/server.js,
  so the panel can use a short, stable path: server.js

  - Passenger sets PORT. This file does not set or hardcode a port.
  - The generated standalone server reads HOSTNAME as a bind address. Some
    Linux shells export HOSTNAME as the server name, which can stop the
    server from accepting local connections. Bind to 127.0.0.1 so the
    Passenger front proxy can connect and the app port is not public.
  - The standalone server changes its working directory to its own folder.
*/
process.env.HOSTNAME = "127.0.0.1";

Promise.all([import("node:path"), import("node:url")])
  .then(([path, url]) => {
    const target = path.join(__dirname, ".next", "standalone", "server.js");
    return import(url.pathToFileURL(target).href);
  })
  .catch((error) => {
    console.error("[startup] Could not start the standalone server:", error);
    process.exit(1);
  });
