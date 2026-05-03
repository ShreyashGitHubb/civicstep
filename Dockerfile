# ---- Build Stage ----
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source files and build
COPY . ./
RUN npm run build

# ---- Production Stage ----
FROM node:20-alpine
WORKDIR /app
# Install a static server that respects $PORT
RUN npm install -g serve
# Copy built files
COPY --from=builder /app/dist ./dist
# Expose the port (Cloud Run provides PORT env var, default to 8080)
ENV PORT 8080
EXPOSE 8080
CMD ["serve", "-s", "dist", "-l", "${PORT}"]
