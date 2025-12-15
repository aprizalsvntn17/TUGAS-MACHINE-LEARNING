import "./globals.css";

export const metadata = {
  title: "TUGAS MACHINE LEARNING CHATBOT",
  description: "Chatbot AI powered by Groq API",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}