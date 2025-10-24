export function Footer() {
  return (
    <footer className="border-t py-6 md:py-8">
      <div className="container flex flex-col items-center justify-center gap-4 md:flex-row">
        <p className="text-center text-sm leading-loose text-muted-foreground">
          Built to make your dream Kerala wedding a reality. &copy; {new Date().getFullYear()} Ease My Wedding.
        </p>
      </div>
    </footer>
  );
}
