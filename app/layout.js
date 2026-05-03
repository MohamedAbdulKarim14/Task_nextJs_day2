import './globals.css';

export const metadata = {
  title: 'Next.js Posts App',
  description: 'Demonstrating fetch caching strategies and ISR',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <a href="/">
              Posts App
            </a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <div>
            <p>Demo: Fetch Caching Strategies & ISR | Next.js App Router</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
