import { profile } from "@/content/profile";
import { Arrow } from "@/components/ui/arrow";
import type { SocialLink } from "@/types/portfolio";

export function SocialLinks({ links = profile.socials }: { links?: readonly SocialLink[] }) {
  return (
    <ul className="social-links" aria-label="Social profiles">
      {links.filter((social) => social.href).map((social) => (
        <li key={social.label}>
          {social.href ? (
            <a className="text-link" href={social.href} target="_blank" rel="noopener noreferrer">
              {social.label}<Arrow /><span className="sr-only"> — opens in a new tab</span>
            </a>
          ) : (
            <span className="social-pending">
              {social.label}<span className="pending-dot" aria-hidden="true" />
              <span className="sr-only"> — profile link not yet added</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
