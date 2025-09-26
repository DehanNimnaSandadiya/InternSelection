import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Created by <span className="font-medium text-foreground">Dehan</span>
        </p>
        <nav className="flex items-center gap-4">
          <Link
            href="https://github.com/DehanNimnaSandadiya"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.486 2 12.021c0 4.426 2.865 8.18 6.839 9.504.5.091.682-.218.682-.485 0-.239-.009-.871-.014-1.71-2.782.606-3.369-1.343-3.369-1.343-.455-1.158-1.11-1.468-1.11-1.468-.908-.622.069-.609.069-.609 1.004.071 1.532 1.034 1.532 1.034.892 1.53 2.341 1.088 2.91.833.091-.648.35-1.088.636-1.339-2.221-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.03-2.689-.103-.253-.447-1.272.098-2.65 0 0 .84-.27 2.75 1.027A9.56 9.56 0 0 1 12 6.844c.851.004 1.707.116 2.506.341 1.909-1.297 2.748-1.027 2.748-1.027.546 1.378.202 2.397.1 2.65.64.701 1.028 1.596 1.028 2.689 0 3.848-2.337 4.695-4.565 4.944.359.31.679.92.679 1.855 0 1.338-.012 2.416-.012 2.744 0 .268.18.58.688.481C19.138 20.197 22 16.445 22 12.02 22 6.486 17.523 2 12 2Z" clipRule="evenodd" />
            </svg>
            GitHub
          </Link>
          <Link
            href="https://portfolio-dusky-gamma-l4vljo894p.vercel.app/#"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 1.5c1.742 0 3.328.646 4.536 1.71l-3.059 3.06A4.5 4.5 0 0 0 7.73 12H4.632A7.507 7.507 0 0 1 12 4.5Zm-7.368 8.25H7.73a4.5 4.5 0 0 0 5.747 2.73l3.059 3.06A7.5 7.5 0 0 1 4.632 12.75Zm12.986 3.768-3.06-3.06a4.5 4.5 0 0 0 0-2.916l3.06-3.06a7.5 7.5 0 0 1 0 9.036Z" />
            </svg>
            Portfolio
          </Link>
          <Link
            href="https://linkedin.com/in/dehannimnasandadiya"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M4.983 3.5C4.983 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.483 1.12 2.483 2.5ZM.24 8.339h4.52V24H.24V8.339ZM8.115 8.339h4.335v2.132h.062c.604-1.145 2.082-2.352 4.285-2.352 4.585 0 5.43 3.016 5.43 6.94V24h-4.52v-7.674c0-1.83-.033-4.183-2.55-4.183-2.552 0-2.943 1.994-2.943 4.055V24H8.115V8.339Z" />
            </svg>
            LinkedIn
          </Link>
        </nav>
      </div>
    </footer>
  );
}


