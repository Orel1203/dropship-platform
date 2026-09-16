import credits from "@/data/credits.json";
import { PageShell, Section } from "@/components/Prose";

export const metadata = {
  title: "קרדיטים לתמונות",
  description: "מקור, יוצר ורישיון לכל תמונה המוצגת באתר.",
};

type Credit = {
  file: string;
  title: string;
  creator: string;
  license: string;
  licenseUrl: string;
  source: string;
  provider: string;
};

export default function CreditsPage() {
  const list = credits as Credit[];

  return (
    <PageShell
      title="קרדיטים לתמונות"
      lead="כל התמונות באתר הן נכסים ברישיון CC0 או ברשות הציבור, שעברו עריכה וחיתוך אצלנו. להלן המקור המלא."
    >
      <Section title={`${list.length} תמונות`}>
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-black/10 text-ink/60">
              <tr>
                <th className="py-2 pe-4 text-start font-medium">קובץ</th>
                <th className="py-2 pe-4 text-start font-medium">יוצר</th>
                <th className="py-2 pe-4 text-start font-medium">רישיון</th>
                <th className="py-2 text-start font-medium">מקור</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {list.map((credit) => (
                <tr key={credit.file}>
                  <td className="py-2 pe-4 align-top font-mono text-xs">{credit.file}</td>
                  <td className="py-2 pe-4 align-top">{credit.creator}</td>
                  <td className="py-2 pe-4 align-top">
                    <a href={credit.licenseUrl} rel="noopener noreferrer nofollow" target="_blank" className="underline">
                      {credit.license}
                    </a>
                  </td>
                  <td className="py-2 align-top">
                    <a href={credit.source} rel="noopener noreferrer nofollow" target="_blank" className="underline">
                      {credit.provider}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </PageShell>
  );
}
