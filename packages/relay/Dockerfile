FROM node:20-slim

WORKDIR /app

# Install workspace deps. The relay imports @agentremote/protocol from the
# monorepo, so we copy the whole repo and install from the root.
COPY package.json package-lock.json ./
COPY packages/protocol ./packages/protocol
COPY packages/relay ./packages/relay

RUN npm ci --omit=optional || npm install

ENV PORT=8080
EXPOSE 8080

CMD ["npm", "start", "-w", "@agentremote/relay"]
