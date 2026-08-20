import { createServer } from "node:http";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("out");
const contentDirectory = path.resolve("content");

const mimeTypes = {
  ".css": "text/css",
  ".html": "text/html",
  ".jpg": "image/jpeg",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

async function resolveFile(urlPath) {
  const decodedPath = decodeURIComponent(urlPath.split("?")[0]);
  const relativePath = decodedPath.replace(/^\/+/, "");
  let candidate = path.resolve(outputDirectory, relativePath);

  if (!candidate.startsWith(`${outputDirectory}${path.sep}`) && candidate !== outputDirectory) {
    return null;
  }

  try {
    if ((await stat(candidate)).isDirectory()) {
      candidate = path.join(candidate, "index.html");
    }
  } catch {
    if (!path.extname(candidate)) {
      candidate = path.join(candidate, "index.html");
    }
  }

  try {
    return (await stat(candidate)).isFile() ? candidate : null;
  } catch {
    return null;
  }
}

const server = createServer(async (request, response) => {
  const filePath = await resolveFile(request.url ?? "/");
  if (!filePath) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }

  response.writeHead(200, {
    "content-type": mimeTypes[path.extname(filePath)] ?? "application/octet-stream",
  });
  response.end(await readFile(filePath));
});

async function getFaqQuestionRoutes() {
  const files = (await readdir(contentDirectory)).filter((file) => file.endsWith(".mdx"));
  const routes = [];

  for (const file of files) {
    const source = await readFile(path.join(contentDirectory, file), "utf8");
    if (!source.includes("faqSection:") || !source.includes("published: true")) continue;

    const slug = source.match(/^slug:\s*["']?([^"'\r\n]+)["']?\s*$/m)?.[1];
    if (!slug) throw new Error(`Missing slug in ${file}`);
    routes.push(`/team-guides/${slug.trim()}/`);
  }

  return routes.sort();
}

async function check(url, label = url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${label} returned HTTP ${response.status}`);
  return response;
}

try {
  await stat(path.join(outputDirectory, "index.html"));
  await stat(path.join(outputDirectory, ".nojekyll"));

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Unable to start static server");
  const origin = `http://127.0.0.1:${address.port}`;

  const questionRoutes = await getFaqQuestionRoutes();
  if (questionRoutes.length !== 22) {
    throw new Error(`Expected 22 FAQ question routes, found ${questionRoutes.length}`);
  }

  const requiredRoutes = [
    "/",
    "/equipment/",
    "/team-guides/",
    "/team-guides/nhs-boys-cross-country-faq/",
    "/team-guides/nhs-boys-cross-country-faq/health-recovery/",
    "/team-guides/nhs-boys-cross-country-faq/shoes-equipment/",
    "/team-guides/nhs-boys-cross-country-faq/training-development/",
    "/team-guides/nhs-boys-cross-country-faq/racing-team-culture/",
    ...questionRoutes,
  ];

  for (const route of requiredRoutes) await check(`${origin}${route}`, route);

  const homeHtml = await (await check(`${origin}/`)).text();
  const assetPaths = [
    ...homeHtml.matchAll(/(?:src|href)="(\/(?:_next\/[^"?#]+|millerman\.jpg))"/g),
  ].map((match) => match[1]);

  for (const assetPath of new Set(assetPaths)) {
    await check(`${origin}${assetPath}`, assetPath);
  }

  const portalLinks = [
    ...homeHtml.matchAll(/href="(https:\/\/(?:athlete|parent)\.paceright\.run[^"]*)"/g),
  ].map((match) => match[1]);
  if (new Set(portalLinks).size !== 2) {
    throw new Error(`Expected two distinct portal links, found ${new Set(portalLinks).size}`);
  }

  console.log(`Validated ${requiredRoutes.length} exported routes over local HTTP.`);
  console.log("Validated all 22 FAQ questions and four collection pages.");
  console.log(`Validated ${new Set(assetPaths).size} home-page assets, including millerman.jpg.`);
  console.log(`Validated portal links: ${[...new Set(portalLinks)].join(", ")}`);
  console.log("Confirmed out/.nojekyll is present.");
} finally {
  await new Promise((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
}
