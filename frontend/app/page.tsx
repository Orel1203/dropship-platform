'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">🛍️ Drop Shipping</h1>
          <div className="flex gap-4">
            <Link href="/login" className="text-gray-600 hover:text-primary transition">
              התחברות
            </Link>
            <Link href="/register" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
              הרשמה
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-6">ברוכים הבאים לפלטפורמת Drop Shipping</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          פלטפורמה מקיפה ליצירה וניהול חנויות drop shipping. בנו את העסק שלכם בקלות!
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/register" className="bg-primary text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-600 transition">
            התחל עכשיו
          </Link>
          <Link href="#features" className="border-2 border-primary text-primary px-8 py-3 rounded-lg text-lg hover:bg-blue-50 transition">
            למד עוד
          </Link>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">התכונות שלנו</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🏪', title: 'ניהול חנויות', desc: 'צור וניהול מספר חנויות בקלות' },
              { icon: '📦', title: 'קטלוג מוצרים', desc: 'הוסף מוצרים עם תמונות ותיאורים' },
              { icon: '📊', title: 'אנליטיקה', desc: 'עקוב אחרי המכירות והרווחים' },
              { icon: '💳', title: 'עיבוד תשלומים', desc: 'קבל תשלומים בטוחים דרך Stripe' },
              { icon: '🚚', title: 'ניהול הזמנות', desc: 'עקוב אחרי הזמנות מתחילה לסוף' },
              { icon: '🔗', title: 'שילוב סספקים', desc: 'התחבר לספקים של drop shipping' },
            ].map((feature, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-lg transition">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">מוכנים להתחיל?</h3>
          <p className="text-lg mb-8">בואו נבנה את הביזנס של drop shipping שלכם ביחד</p>
          <Link href="/register" className="bg-white text-primary px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition inline-block">
            הרשמו בחינם
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2026 Drop Shipping Platform. כל הזכויות שמורות.</p>
        </div>
      </footer>
    </div>
  );
}
