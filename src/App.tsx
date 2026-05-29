import { useEffect, useState } from 'react';

export default function TimiOlugaMinistries() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const fadeStyle = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0px)' : 'translateY(25px)',
    transition: `all 0.8s ease ${delay}s`,
  });

  const cardHover = {
    border: '1px solid #222',
    padding: '20px',
    borderRadius: '10px',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  };

  const buttonStyle = {
    backgroundColor: '#d4a017',
    color: '#000',
    padding: '12px 20px',
    fontWeight: '900',
    border: 'none',
    cursor: 'pointer',
    borderRadius: '6px',
    transition: 'all 0.3s ease',
  };

  return (
    <div
      style={{
        backgroundColor: '#000',
        color: '#fff',
        minHeight: '100vh',
        fontFamily: 'sans-serif',
      }}
    >
      {/* NAVBAR */}
      <header style={{ borderBottom: '1px solid #222', padding: '20px 0' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
          <div>
            <h1
              style={{ color: '#d4a017', fontSize: '32px', fontWeight: '900' }}
            >
              TIMI OLUGA
            </h1>
            <p
              style={{
                letterSpacing: '6px',
                fontSize: '12px',
                fontWeight: '600',
              }}
            >
              MINISTRIES
            </p>
          </div>

          <nav
            style={{
              display: 'flex',
              gap: '18px',
              fontSize: '13px',
              fontWeight: '600',
            }}
          >
            {['Home', 'About', 'Services', 'Sermons', 'Events', 'Contact'].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  style={{
                    color: '#ddd',
                    textDecoration: 'none',
                    transition: '0.3s',
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = '#d4a017')
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#ddd')}
                >
                  {item}
                </a>
              )
            )}
          </nav>

          <button
            style={buttonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 20px #d4a017';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            DONATE
          </button>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        style={{ textAlign: 'center', padding: '90px 20px', ...fadeStyle(0.1) }}
      >
        <p
          style={{ color: '#d4a017', fontWeight: '700', letterSpacing: '4px' }}
        >
          WELCOME TO MINISTRY
        </p>

        <h2 style={{ fontSize: '52px', fontWeight: '900' }}>
          A GENERATION <span style={{ color: '#d4a017' }}>ON FIRE</span> FOR GOD
        </h2>

        <p style={{ maxWidth: '650px', margin: '0 auto', color: '#bbb' }}>
          Igniting hearts. Transforming lives. Advancing God’s Kingdom through
          revival and holiness.
        </p>

        <div style={{ marginTop: '30px' }}>
          <button
            style={{ ...buttonStyle, marginRight: '10px' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 20px #d4a017';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            WATCH SERMONS
          </button>

          <button
            style={{
              backgroundColor: 'transparent',
              border: '2px solid #d4a017',
              color: '#fff',
              padding: '12px 20px',
              fontWeight: '800',
              borderRadius: '6px',
              transition: '0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#d4a017';
              e.currentTarget.style.color = '#000';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#fff';
            }}
          >
            JOIN THE MOVEMENT
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        style={{ padding: '80px 20px', textAlign: 'center', ...fadeStyle(0.2) }}
      >
        <h2 style={{ color: '#d4a017', fontWeight: '900' }}>OUR MISSION</h2>

        <h3 style={{ fontSize: '28px', fontWeight: '900' }}>
          WIN SOULS. MAKE DISCIPLES. RAISE REVIVAL.
        </h3>

        <p style={{ maxWidth: '700px', margin: '20px auto', color: '#bbb' }}>
          Timi Oluga Ministries exists to reveal Jesus Christ, awaken hearts
          back to God, and raise a generation walking in holiness, power, and
          intimacy with the Holy Spirit.
        </p>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        style={{ padding: '80px 20px', ...fadeStyle(0.3) }}
      >
        <h2
          style={{ textAlign: 'center', color: '#d4a017', fontWeight: '900' }}
        >
          WHAT WE DO
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))',
            gap: '20px',
            marginTop: '40px',
          }}
        >
          {[
            { t: 'Win Souls', d: 'Reaching the lost with the Gospel.' },
            { t: 'Teach Truth', d: 'Sound doctrine and biblical wisdom.' },
            {
              t: 'Make Disciples',
              d: 'Raising committed followers of Christ.',
            },
            { t: 'Impact Nations', d: 'Spreading revival globally.' },
          ].map((item) => (
            <div
              key={item.t}
              style={cardHover}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = '#d4a017';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.borderColor = '#222';
              }}
            >
              <h3 style={{ color: '#d4a017', fontWeight: '900' }}>{item.t}</h3>
              <p style={{ color: '#bbb' }}>{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERMONS */}
      <section id="sermons" style={{ padding: '80px 20px', ...fadeStyle(0.4) }}>
        <h2
          style={{ textAlign: 'center', color: '#d4a017', fontWeight: '900' }}
        >
          LATEST SERMONS
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))',
            gap: '20px',
            marginTop: '40px',
          }}
        >
          {[
            'The Power of Surrender',
            'Burning Purpose',
            'Walking in the Spirit',
            'Victory in Christ',
          ].map((t) => (
            <div
              key={t}
              style={{
                background: '#111',
                padding: '20px',
                borderRadius: '10px',
                transition: '0.3s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.03)';
                e.currentTarget.style.border = '1px solid #d4a017';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.border = 'none';
              }}
            >
              <h3 style={{ fontWeight: '900' }}>{t}</h3>
              <p style={{ color: '#bbb' }}>Pastor Timi Oluga</p>
            </div>
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section
        id="events"
        style={{ padding: '80px 20px', textAlign: 'center', ...fadeStyle(0.5) }}
      >
        <h2 style={{ color: '#d4a017', fontWeight: '900' }}>EVENTS</h2>
        <p style={{ color: '#bbb' }}>
          Upcoming meetings, crusades, and revival programs will appear here.
        </p>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        style={{ padding: '80px 20px', textAlign: 'center', ...fadeStyle(0.6) }}
      >
        <h2 style={{ color: '#d4a017', fontWeight: '900' }}>CONTACT</h2>
        <p style={{ color: '#bbb' }}>
          YouTube | Instagram | Facebook | Email:timiolugamin@gmail.com
        </p>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: '1px solid #222',
          textAlign: 'center',
          padding: '30px',
          color: '#777',
        }}
      >
        <span style={{ color: '#d4a017', fontWeight: '900' }}>
          TIMI OLUGA MINISTRIES
        </span>{' '}
        © 2026 — All Rights Reserved
      </footer>
    </div>
  );
}
