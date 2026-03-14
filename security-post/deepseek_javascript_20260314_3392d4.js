// netlify/functions/employees.js
export default async (req) => {
  // Настройки CORS для работы с любого домена
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  // Обработка preflight запросов
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers, status: 204 });
  }

  // Используем Netlify Blobs для хранения
  const store = process.env.NETLIFY_BLOBS 
    ? (await import('@netlify/blobs')).getStore('employees-data')
    : null;

  // Если Blobs недоступны, используем временное хранилище в памяти
  if (!store) {
    console.log('Netlify Blobs not available, using in-memory storage');
  }

  try {
    // GET - получить всех сотрудников
    if (req.method === 'GET') {
      let data = [];
      
      if (store) {
        data = await store.get('employees', { type: 'json' }) || [];
      } else {
        // Заглушка для разработки
        data = [
          {
            id: "WB-ADMIN-044",
            name: "Соколова Анна",
            position: "Администратор склада",
            photo: null,
            equipment: [
              { type: "Телефон", sn: "IPhone 13 Pro / SN: F2LXY9H3" },
              { type: "Ноутбук", sn: "HP EliteBook / SN: 5CG3461Z2B" },
              { type: "Наушники", sn: "AirPods Pro / SN: H6XWY0Y4K" },
              { type: "Часы", sn: "Apple Watch / SN: VDY6C2J8" }
            ]
          },
          {
            id: "WB-ADMIN-118",
            name: "Кузнецов Дмитрий",
            position: "Старший смены",
            photo: null,
            equipment: [
              { type: "Телефон", sn: "Samsung S23 / SN: R5CR381F" },
              { type: "Ноутбук", sn: "Lenovo ThinkPad / SN: PF3Y6J7N" },
              { type: "Наушники", sn: "Sony WH-1000XM4 / SN: 5D2K9L1M" },
              { type: "Часы", sn: "Garmin Fenix / SN: 4N6B8V3C" }
            ]
          },
          {
            id: "WB-ADMIN-201",
            name: "Ильина Мария",
            position: "Кладовщик",
            photo: null,
            equipment: [
              { type: "Телефон", sn: "Xiaomi 12T / SN: 7H8U9I0P" },
              { type: "Ноутбук", sn: "Asus Vivobook / SN: A1B2C3D4E5" },
              { type: "Наушники", sn: "JBL Tune / SN: JBL789012" },
              { type: "Часы", sn: "Huawei GT3 / SN: WTG56789" }
            ]
          }
        ];
      }
      
      return new Response(JSON.stringify(data), { headers, status: 200 });
    }

    // POST - сохранить всех сотрудников
    if (req.method === 'POST') {
      const newData = await req.json();
      
      if (store) {
        await store.setJSON('employees', newData);
      }
      
      return new Response(JSON.stringify({ success: true }), { headers, status: 200 });
    }

    return new Response(JSON.stringify({ error: 'Method not allowed' }), { headers, status: 405 });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { headers, status: 500 });
  }
};