import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import footerContent from "@/data/footer.json";
import { getCopyrightYear } from "@/lib/copyright-year";
import styles from "./SiteFooter.module.css";

export default async function SiteFooter() {
  const { headline, action, navigation, logo, legal } = footerContent;
  const year = await getCopyrightYear();

  return (
    <footer className={styles.footer}>
      <h2 className={styles.headline}>
        {headline.firstLine}
        <br />
        {headline.secondLine}
      </h2>

      <div className={styles.details}>
        <div className={styles.start}>
          <p>{action.prompt}</p>
          <Link className={styles.action} href={action.href}>
            {action.label}
            <span className={styles.actionIcon}>
              <ArrowRight aria-hidden="true" size={16} />
            </span>
          </Link>
        </div>

        <nav className={styles.navigation} aria-label={navigation.label}>
          {navigation.groups.map(({ title, links }) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className={styles.brand}>
        <Link className={styles.wordmark} href={logo.href}>
          <Image
            className={styles.brandLogo}
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            sizes="(max-width: 570px) 240px, (max-width: 1220px) 42vw, 512px"
          />
        </Link>
        <ul className={styles.legal}>
          <li>© {year} {legal.copyrightHolder}</li>
          {legal.links.map(({ label, href }) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
