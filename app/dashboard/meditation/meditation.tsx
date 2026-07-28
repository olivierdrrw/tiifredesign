"use client";

import { useState } from "react";

export default function Meditation() {
  const [seconds, setSeconds] = useState(600);

  return (
    <div>
      {seconds}
    </div>
  );
}