"use client";

import Link from "next/link";

export default function Error() {
  return (
    <div
      dir="ltr"
      className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center"
    >
      <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
        An error occurred on the client
      </h1>
      <p className="mt-2 text-base text-gray-600">
        The server encountered an internal error. Please try again later.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-md bg-[#E85D04] px-4 py-2 text-white hover:bg-[#EE7343]"
      >
        Home page
      </Link>
    </div>
  );
}
