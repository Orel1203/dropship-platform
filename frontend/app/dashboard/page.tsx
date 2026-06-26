'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [stores, setStores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const userRes = await axios.get('http://localhost:5000/api/v1/auth/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(userRes.data);

        const storesRes = await axios.get('http://localhost:5000/api/v1/stores', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStores(storesRes.data.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="text-center py-20">טוען...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-primary">📊 לוח בקרה</h1>
          <button
            onClick={() => {
              localStorage.removeItem('token');
              window.location.href = '/';
            }}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            התנתק
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">ברוכים הבאים, {user?.firstName}!</h2>
          <Link
            href="/dashboard/create-store"
            className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition inline-block"
          >
            + צור חנות חדשה
          </Link>
        </div>

        {/* Stores Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {stores.length > 0 ? (
            stores.map((store: any) => (
              <Link
                key={store.id}
                href={`/dashboard/store/${store.id}`}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer"
              >
                <h3 className="text-xl font-bold mb-2">{store.name}</h3>
                <p className="text-gray-600 mb-4">{store.description}</p>
                <div className="text-sm text-gray-500">
                  <p>📦 מוצרים: {store.productCount || 0}</p>
                  <p>📈 הזמנות: {store.orderCount || 0}</p>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-3 text-center py-12">
              <p className="text-gray-600 mb-4">אין חנויות עדיין</p>
              <Link
                href="/dashboard/create-store"
                className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition inline-block"
              >
                צור את החנות הראשונה שלך
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
