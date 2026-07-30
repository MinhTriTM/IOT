import './globals.css';

export const metadata = {
  title: 'Nền Tảng Giám Sát Vi Khí Hậu & AI Bệnh Nấm Vân Chi Đỏ',
  description: 'Hệ thống IoT Giám sát Vi khí hậu thời gian thực & Chẩn đoán Bệnh Nấm Vân Chi Đỏ bằng mô hình Deep Learning YOLO v8/v9',
  manifest: '/manifest.json',
  themeColor: '#00f2fe',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Nấm Vân Chi AI'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;600;700&display=swap" rel="stylesheet" />
        <link rel="icon" href="/icons/icon-192x192.png" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
      </head>
      <body className="bg-[#080c14] text-slate-100 antialiased selection:bg-cyan-500 selection:text-black">
        {children}
        
        {/* Tự động đăng ký PWA Service Worker */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/service-worker.js')
                    .then(function(registration) {
                      console.log('[PWA] Service Worker đăng ký thành công với scope:', registration.scope);
                    })
                    .catch(function(error) {
                      console.error('[PWA] Lỗi đăng ký Service Worker:', error);
                    });
                });
              }
            `
          }}
        />
      </body>
    </html>
  );
}
