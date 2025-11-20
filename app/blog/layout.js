export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
      >
        <nav>NavBar</nav>
        {children}
      </body>
    </html>
  );
  }