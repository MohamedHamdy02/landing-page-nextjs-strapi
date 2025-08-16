"use client";

import Link from "next/link";

const NotFoundComponents = () => {
  return (
    <div
      dir="ltr"
      className="flex min-h-screen flex-col items-center justify-center px-4 text-center"
    >
      <p className="mb-4 text-lg text-gray-700">
        We're sorry, but the page you are looking for does not exist.
      </p>
      <p className="text-base font-medium">
        Go back to the{" "}
        <Link href="/" className="text-[#e4754d] hover:text-[#EE7343]">
          Home page
        </Link>
      </p>
    </div>
  );
};

export default NotFoundComponents;
