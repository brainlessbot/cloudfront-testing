// pages/test/[slug].jsx

import { useEffect, useState } from 'react';

// Define the type for the props we'll receive from getStaticProps
// This is important for type-safety and clarity.
/**
 * @typedef {object} PageProps
 * @property {string} dateString
 * @property {string} slug
 */

/**
 * The main component for the dynamic page.
 * It displays the generated date and time and the slug from the URL.
 * It also demonstrates how to handle client-side hydration, which is a key part of using getStaticProps.
 * * @param {PageProps} props
 */
export default function DynamicPage({ dateString, slug }) {
  // Use state to track whether the component has been hydrated on the client.
  // This allows us to display a different value on the server vs. the client.
  const [isClient, setIsClient] = useState(false);

  // When the component mounts, it means we are on the client side.
  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4">
      <div className="bg-gray-800 p-8 rounded-xl shadow-lg text-center max-w-lg w-full">
        <h1 className="text-4xl font-bold mb-4 text-purple-400">
          Dynamic Page
        </h1>
        <p className="text-xl mb-6">
          You are viewing the page for slug: <strong className="text-purple-300">{slug}</strong>
        </p>
        <div className="bg-gray-700 p-6 rounded-lg mb-6">
          <h2 className="text-2xl font-semibold mb-2">
            Generated Time
          </h2>
          <p className="text-lg">
            This page was statically generated at: <strong className="text-yellow-400">{dateString}</strong>
          </p>
          <p className="text-sm text-gray-400 mt-2">
            This value is cached for up to 1 day on the server.
          </p>
        </div>

        {/*
          This section demonstrates the difference between server-side and client-side rendering.
          The client-side date will update every time the page is rendered on the user's browser.
          The server-side date remains fixed for the cache duration.
        */}
        <div className="bg-gray-700 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">
            Client-Side Time
          </h2>
          <p className="text-lg">
            The current client-side time is: <strong className="text-green-400">{isClient ? new Date().toLocaleString() : 'Loading...'}</strong>
          </p>
        </div>

        <p className="text-sm text-gray-500 mt-8">
          This project uses Next.js 15 Pages Router.
        </p>
      </div>
    </div>
  );
}

//
// Next.js Data Fetching Functions
//

/**
 * `getStaticPaths` is required for a dynamic route with `getStaticProps`
 * and `fallback: 'blocking'`. It defines which paths will be pre-rendered
 * at build time.
 * * In this example, we don't pre-render any pages at build time. Instead,
 * we return an empty array for `paths`.
 * * `fallback: 'blocking'` tells Next.js to wait for getStaticProps to
 * generate the page on the first request for a path that doesn't exist
 * in the 'paths' array. This prevents the user from seeing a loading state.
 * * @returns {Promise<object>}
 */
export async function getStaticPaths() {
  return {
    paths: [], // No paths are pre-rendered at build time
    fallback: 'blocking', // Wait for a new page to be generated on the server
  };
}

/**
 * `getStaticProps` fetches data at build time or on the first request
 * when `fallback: 'blocking'` is used.
 * * @param {object} context
 * @param {object} context.params
 * @param {string} context.params.slug The slug from the URL
 * @returns {Promise<object>}
 */
export async function getStaticProps(context) {
  // Simulate a data fetching delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // Fetch the current date and time
  const now = new Date();
  const dateString = now.toLocaleString();

  // Return the props for the page component.
  // The revalidate property tells Next.js how often to re-generate the page.
  // We set it to 86400 seconds (24 hours).
  return {
    props: {
      dateString,
      slug: context.params.slug,
    },
    // Cache the page for 1 day (86400 seconds).
    // After 1 day, the next request will trigger a re-generation.
    revalidate: 86400,
  };
}
