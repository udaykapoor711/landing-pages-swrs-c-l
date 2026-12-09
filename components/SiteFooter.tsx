import Image from "next/image";
import Link from "next/link";
import footerContent from "@/data/footer.json";
import { site } from "@/lib/site";
import { getCopyrightYear } from "@/lib/copyright-year";
import styles from "./SiteFooter.module.css";

export default async function SiteFooter() {
  const { tagline, navigation, logo, legal } = footerContent;
  const year = await getCopyrightYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.main}>
        <div className={styles.brand}>
          <Link className={styles.logo} href={logo.href}>
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
            />
          </Link>
          <p className={styles.tagline}>{tagline}</p>
          <a className={styles.email} href={`mailto:${site.contactEmail}`}>
            {site.contactEmail}
          </a>
        </div>

        <nav className={styles.navigation} aria-label={navigation.label}>
          {navigation.groups.map(({ title, links }) => (
            <div key={title}>
              <h2 className={styles.groupTitle}>{title}</h2>
              <ul className={styles.links}>
                {links.map(({ label, href }) => (
                  <li key={href}>
                    {href.startsWith("http") ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <ul className={styles.legal}>
        <li>
          © {year} {legal.copyrightHolder}
        </li>
        {legal.links.map(({ label, href }) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
