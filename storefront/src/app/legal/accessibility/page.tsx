import { Bullets, PageShell, Section } from "@/components/Prose";
import { store } from "@/data/store";

export const metadata = {
  title: "הצהרת נגישות",
  description: "מאמצי הנגישות באתר, התקן שאליו אנו שואפים ודרכי פנייה לרכז הנגישות.",
};

export default function AccessibilityPage() {
  return (
    <PageShell title="הצהרת נגישות" updated lead="אנחנו רוצים שכל אחד יוכל לקנות כאן בנוחות.">
      <Section title="מה נעשה">
        <Bullets
          items={[
            "האתר נבנה במבנה סמנטי עם כותרות היררכיות וטקסט חלופי לתמונות.",
            "ניווט מלא באמצעות מקלדת, כולל קישור דילוג לתוכן הראשי.",
            "ניגודיות צבעים גבוהה וגדלי טקסט הניתנים להגדלה עד 200% ללא אובדן תוכן.",
            "תמיכה בקוראי מסך נפוצים ובכיווניות ימין-לשמאל.",
          ]}
        />
      </Section>

      <Section title="התקן">
        <p>
          אנו שואפים לעמוד בתקן הישראלי ת״י 5568 ברמה AA, המבוסס על הנחיות WCAG 2.0. תהליך הנגשה הוא מתמשך,
          וייתכנו עמודים שטרם הונגשו במלואם.
        </p>
      </Section>

      <Section title="רכז נגישות">
        <p>
          נתקלת בבעיית נגישות? נשמח לדעת ולתקן. פנייה לרכז הנגישות: {store.email}, טלפון {store.phone}. נענה
          בתוך שני ימי עסקים.
        </p>
      </Section>
    </PageShell>
  );
}
