import { site } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="mt-6 invisible border-t border-line py-6 text-center text-xs text-muted md:visible md:mt-10">
      {site.footerText}
    </footer>
  );
}
