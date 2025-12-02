"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="home">
      <div className="container mx-auto">
        <Link href="/dashboard"> Dashboard </Link>
      </div>
    </div>
  );
}
