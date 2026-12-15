import { ThemeProvider } from "next-themes";
import { RouterContext } from "next/dist/shared/lib/router-context";
import * as NextImage from "next/image";
import "../src/styles/main.css";
import 'draft-js/dist/Draft.css';

import { QueryClient, QueryClientProvider } from "react-query";

const OriginalNextImage = NextImage.default;

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  nextRouter: {
    Provider: RouterContext.Provider,
  },
  darkMode: {
    classTarget: "html",
    stylePreview: true,
  },
};

export const decorators = [
  (Story) => (
    <QueryClientProvider
      client={
        new QueryClient({
          defaultOptions: {
            queries: {
              refetchOnWindowFocus: false,
              enabled: false,
              retry: false,
            },
          },
        })
      }
    >
      <ThemeProvider defaultTheme="system" attribute="class">
        <Story />
        <div id="myportal" />
      </ThemeProvider>
    </QueryClientProvider>
  ),
];

Object.defineProperty(NextImage, "default", {
  configurable: true,
  value: (props) => <OriginalNextImage {...props} unoptimized />,
});
