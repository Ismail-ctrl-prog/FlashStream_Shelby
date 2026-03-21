# FlashStream

A high-performance, decentralized video streaming application built on [Shelby Protocol](https://shelby.xyz). FlashStream leverages Shelby's Hot Storage architecture to deliver YouTube-grade streaming experiences directly from a decentralized network.

## What it does

- Transcodes video into HLS format with adaptive bitrate (multiple quality levels)
- Uploads video segments to Shelby's decentralized storage network
- Streams video in the browser using the Shelby Video Player

## Tech Stack

- **[@shelby-protocol/media-prepare](https://media-kit.shelby.xyz)** — Video transcoding and HLS packaging
- **[@shelby-protocol/sdk](https://media-kit.shelby.xyz)** — Uploading blobs to Shelby testnet
- **[@shelby-protocol/player](https://media-kit.shelby.xyz)** — Adaptive bitrate video player
- **Next.js + TailwindCSS** — Frontend web app

## Project Structure
```
FlashStream/
├── transcode.ts        # Transcodes input.mp4 to HLS format
├── upload.ts           # Uploads HLS segments to Shelby testnet
├── web/                # Next.js frontend with video player
│   ├── app/page.tsx    # Main player page
│   └── next.config.ts  # Proxy config for CORS
└── output/             # Transcoded HLS files (gitignored)
```

## Getting Started

### 1. Install dependencies
```bash
npm install
cd web && npm install
```

### 2. Set your API key
```bash
export SHELBY_API_KEY=your_api_key_here
```

### 3. Transcode your video
Place your video as `input.mp4` in the root folder, then:
```bash
npx tsx transcode.ts
```

### 4. Upload to Shelby
```bash
npx tsx upload.ts
```

### 5. Run the player
```bash
cd web
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to watch your video stream from the decentralized network!

## Notes

- Built on Shelby testnet
- Requires an [Aptos Labs API key](https://geomi.dev) for testnet access
- Video blobs expire after 7 days on testnet
