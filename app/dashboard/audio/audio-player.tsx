"use client";

type AudioPlayerProps = {
  audioUrl: string;
};

export default function AudioPlayer({
  audioUrl,
}: AudioPlayerProps) {
  return (
    <audio
      controls
      src={audioUrl}
      className="w-full"
    />
  );
}