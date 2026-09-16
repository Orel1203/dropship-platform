import Link from "next/link";

import { PageShell, Section } from "@/components/Prose";
import { store } from "@/data/store";

export const metadata = {
  title: "עלינו",
  description: "איך נבחרים השעונים, איך עובד המשלוח ולמה המחירים נראים ככה.",
};

export default function AboutPage() {
  return (
    <PageShell title="עלינו" lead={store.tagline}>
      <Section title="הרעיון">
        <p>
          שעון טוב הוא הפריט היחיד שאפשר ללבוש כל יום במשך שנים. רוב האנשים משלמים עליו הרבה יותר מדי — לא בגלל
          המנגנון, אלא בגלל השם על החוגה. {store.nameHe} נולדה מהמקום הזה: לבחור דגמים נקיים ועמידים, לעבוד
          ישירות מול יצרנים וספקים, ולהעביר את ההפרש ללקוח.
        </p>
      </Section>

      <Section title="איך אנחנו בוחרים">
        <p>
          כל דגם נבחן לפי ארבעה קריטריונים: קריאות החוגה, איכות המארז והרצועה, דירוג עמידות במים, ועקביות
          המשלוחים של הספק. דגם שלא עומד באחד מהם לא נכנס לקטלוג, גם אם המחיר מפתה.
        </p>
      </Section>

      <Section title="איך זה מגיע אליכם">
        <p>
          אנחנו עובדים במודל אספקה ישירה: ההזמנה עוברת לספק שמכין ושולח את השעון אליכם. אין מחסן, אין מלאי
          יקר, ואין עלויות שמתגלגלות למחיר. בתמורה, זמן האספקה ארוך מעט יותר — {store.deliveryDays}. הכל כתוב
          מראש ב
          <Link href="/legal/shipping" className="underline">
            מדיניות המשלוחים
          </Link>
          .
        </p>
      </Section>

      <Section title="מה אנחנו מבטיחים">
        <p>
          {store.warrantyMonths} חודשי אחריות, {store.returnDays} ימי ביטול, ותשובה אנושית לכל פנייה בתוך שני
          ימי עסקים. אם משהו השתבש — כותבים אלינו ל־{store.email} ומטפלים.
        </p>
      </Section>
    </PageShell>
  );
}
