// Chrome's own new tab page shows these shortcuts in its top-right corner.
// The extension replaces that page, so this brings them back.
const ACCOUNT_URL = "https://myaccount.google.com/";

const iconButton =
  "flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted-foreground/15 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2";

function AccountIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-7"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="10" r="3.25" />
      <path d="M5.5 18.5c1.4-2.3 3.8-3.5 6.5-3.5s5.1 1.2 6.5 3.5" />
    </svg>
  );
}

export default function TopBar() {
  return (
    <nav
      aria-label="Google shortcuts"
      className="flex items-center justify-end gap-1 sm:gap-2 px-3 py-2 sm:px-6 sm:py-4 text-sm sm:text-base"
    >
      <a
        href="https://mail.google.com/mail/"
        className="px-2 py-1 text-muted-foreground transition-colors hover:text-foreground hover:underline"
      >
        Gmail
      </a>
      <a href={ACCOUNT_URL} className={iconButton} aria-label="Google Account">
        <AccountIcon />
      </a>
    </nav>
  );
}
