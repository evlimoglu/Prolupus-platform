import Link from "next/link";

export default function AuthorityLinks({ locale }: { locale: string }) {
  return (
    <div className="mt-16 border-t border-white/10 pt-8">
      <h3 className="text-xl font-semibold mb-4">
        Related Technical Architecture
      </h3>
      <ul className="space-y-2 text-sm opacity-90">
        <li>
          <Link href={`/${locale}/sistem-mimarisi`}>
            System Architecture Overview
          </Link>
        </li>
        <li>
          <Link href={`/${locale}/rf-entegrasyon-vhf-uhf`}>
            RF Integration – VHF/UHF
          </Link>
        </li>
        <li>
          <Link href={`/${locale}/cok-kanalli-kayit-mimarisi`}>
            Multi-Channel Recording Design
          </Link>
        </li>
        <li>
          <Link href={`/${locale}/kayit-butunlugu-ve-veri-dogrulama`}>
            Recording Integrity & Validation
          </Link>
        </li>
      </ul>
    </div>
  );
}
