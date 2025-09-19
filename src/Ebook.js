import React from 'react';

const ebooks = [
  {
    title: "Facebook Ads Mastery",
    description: "Learn how to run successful Facebook ad campaigns.",
    image: "https://via.placeholder.com/300x180?text=Facebook+Ads",
    link: "#",
  },
  {
    title: "Instagram Growth Guide",
    description: "Grow your audience and increase engagement on Instagram.",
    image: "https://via.placeholder.com/300x180?text=Instagram+Guide",
    link: "#",
  },
  {
    title: "Google Ads Beginner's Pack",
    description: "Everything you need to get started with Google Ads.",
    image: "https://via.placeholder.com/300x180?text=Google+Ads",
    link: "#",
  },
];

export default function Ebook() {
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>📚 Free E-Books</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
      }}>
        {ebooks.map((ebook, index) => (
          <div key={index} style={{
            border: '1px solid #ddd',
            borderRadius: '12px',
            padding: '15px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
            textAlign: 'center',
          }}>
            <img src={ebook.image} alt={ebook.title} style={{ width: '100%', borderRadius: '8px' }} />
            <h3 style={{ margin: '15px 0 10px' }}>{ebook.title}</h3>
            <p style={{ fontSize: '14px', color: '#555' }}>{ebook.description}</p>
            <a
              href={ebook.link}
              style={{
                marginTop: '10px',
                display: 'inline-block',
                background: '#0d6efd',
                color: '#fff',
                padding: '8px 16px',
                borderRadius: '6px',
                textDecoration: 'none',
              }}
            >
              📥 Download
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
