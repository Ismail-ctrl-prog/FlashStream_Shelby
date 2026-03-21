"use client";

import { VideoPlayer } from "@shelby-protocol/player";

export default function Home() {
  const playbackUrl = `/shelby/v1/blobs/0x271096106682d5b04903b9880ac4b213df44d624072986de2f762729364c5cd6/video7%2Fmaster.m3u8`;

  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center p-8">
      <h1 className="text-white text-3xl font-bold mb-8">FlashStream</h1>
      <div className="w-full max-w-4xl">
        <VideoPlayer
          src={playbackUrl}
          title="My Video"
          config={{
            abr: {
              enabled: true,
              defaultBandwidthEstimate: 2_000_000,
            },
            streaming: {
              bufferingGoal: 30,
              rebufferingGoal: 2,
            },
          }}
        />
      </div>
    </main>
  );
}
