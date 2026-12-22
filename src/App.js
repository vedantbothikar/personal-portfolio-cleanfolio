import './App.css'
import Ideas from './Ideas'

const experience = [
  {
    number: '01', company: 'Salesforce', role: 'Member of Technical Staff', date: '2026 — Present',
    description: 'Building security infrastructure and intelligent tooling: from a unified IP-blocking control plane to AI agents that help resolve cloud security issues.',
    tags: ['Security infrastructure', 'AI agents', 'AWS'],
  },
  {
    number: '02', company: 'Mastercard', role: 'Software Engineer', date: '2023 — 2024',
    description: 'Helped bring passkey authentication to more than a million shoppers, and built services that make digital payments work behind the scenes.',
    tags: ['Payments', 'Java', 'Spring Boot'],
  },
  {
    number: '03', company: 'Azodha', role: 'Software Engineer', date: '2022 — 2023',
    description: 'Built telemedicine experiences across web, real-time chat, scheduling, and a Chrome extension.',
    tags: ['Healthcare', 'Node.js', 'React'],
  },
]

const skills = [
  ['Languages', 'Java · Python · Go · JavaScript · TypeScript · C++'],
  ['Frontend', 'React.js · Redux · HTML · CSS'],
  ['Backend', 'Spring Boot · Node.js · Express.js'],
  ['Cloud & infra', 'AWS · Docker · Git · Linux'],
  ['Databases', 'DynamoDB · MongoDB · MySQL'],
  ['Security', 'DDoS mitigation · Network security & segmentation'],
]

const Arrow = () => <span aria-hidden='true'>↗</span>

function App() {
  if (window.location.pathname.replace(/\/$/, '') === '/ideas' || new URLSearchParams(window.location.search).get('page') === 'ideas') return <Ideas />

  const moveOrbit = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width - 0.5) * 20}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height - 0.5) * 20}px`)
  }
  const resetOrbit = (event) => {
    event.currentTarget.style.setProperty('--pointer-x', '0px')
    event.currentTarget.style.setProperty('--pointer-y', '0px')
  }

  return (
    <div className='site' id='top'>
      <a className='skip-link' href='#main'>Skip to content</a>
      <header className='header wrap'>
        <a className='brand' href='#top' aria-label='Vedant Bothikar, home'>VB<span>✳</span></a>
        <nav aria-label='Main navigation'>
          <a href='#work'>Work</a><a href='#about'>About</a><a href='/ideas'>Ideas</a><a href='#contact'>Contact</a>
        </nav>
        <a className='header-resume' href={`${process.env.PUBLIC_URL}/resume.pdf`} target='_blank' rel='noreferrer'>Résumé <Arrow /></a>
      </header>

      <main id='main'>
        <section className='hero wrap' aria-labelledby='hero-title'>
          <div className='hero-copy'>
            <div className='eyebrow'><span className='status-dot' /> SOFTWARE ENGINEER <span className='eyebrow-divider'>/</span> SAN FRANCISCO</div>
            <h1 id='hero-title'>Building<br /><span>what’s</span><br />next<span className='period'>.</span></h1>
            <p>I’m Vedant — an engineer building thoughtful systems for a more connected, intelligent world.</p>
            <div className='hero-actions'><a className='button button-light' href='#work'>Explore my work <span>↓</span></a><a className='text-link' href='#contact'>Let’s connect <Arrow /></a></div>
          </div>
          <div className='hero-art' aria-hidden='true' onPointerMove={moveOrbit} onPointerLeave={resetOrbit}>
            <div className='art-label art-label-top'>SYSTEMS <span>✳</span> INTELLIGENCE</div>
            <div className='orbit orbit-one' /><div className='orbit orbit-two' /><div className='orbit orbit-three' />
            <div className='planet'><div className='planet-grid' /><span className='planet-cross'>✳</span></div>
            <div className='orbit-point point-one' /><div className='orbit-point point-two' /><div className='orbit-point point-three' />
            <div className='art-coordinate'>37° 46′ N<br />122° 25′ W</div>
            <div className='art-label art-label-bottom'><span>FIG. 01</span> ALWAYS IN MOTION ↗</div>
          </div>
          <div className='hero-bottom'><span>SCROLL TO EXPLORE</span><span>ENGINEERING WITH INTENT <span className='mini-star'>✳</span></span></div>
        </section>

        <section className='intro section wrap' id='about'>
          <div className='section-kicker'><span>01 / THE SHORT VERSION</span><span>✳</span></div>
          <div className='intro-grid'><h2>Curious by nature.<br /><em>Engineer</em> by choice.</h2><div><p>I love the space where big ideas meet the details that make them real. My work spans security, payments, healthcare, and machine learning — always with an eye on the people and systems on the other side.</p><p>Currently building at Salesforce. Previously at Mastercard and Azodha. I earned my M.S. in Computer Science at Georgia Tech.</p><a className='under-link' href={`${process.env.PUBLIC_URL}/resume.pdf`} target='_blank' rel='noreferrer'>Resume <Arrow /></a></div></div>
          <a className='ideas-showcase' href='/ideas'>
            <div className='showcase-copy'><div className='showcase-kicker'><span>INDEPENDENT IDEAS & CONCEPTS</span><span>✳</span></div><h2>Ideas are<br /><em>meant to go</em><br />somewhere<span>.</span></h2><p>I explore possibilities for businesses and turn them into concepts you can see, question, and imagine.</p><span className='showcase-action'>Step into the ideas lab <span aria-hidden='true'>↗</span></span></div>
            <div className='showcase-art' aria-hidden='true'><span className='showcase-index'>A COLLECTION OF WHAT COULD BE / 01—02</span><div className='showcase-orbit orbit-a' /><div className='showcase-orbit orbit-b' /><div className='showcase-cover cover-apple'><img src='/concept-covers/apple-neural.png' alt='' /><span>01 / APPLE NEURAL</span></div><div className='showcase-cover cover-netflix'><img src='/concept-covers/netflix-net.png' alt='' /><span>02 / NETFLIX NET</span></div><span className='showcase-stamp'>IDEAS<br />IN ORBIT ✳</span></div>
          </a>
        </section>

        <section className='work section wrap' id='work'>
          <div className='section-kicker'><span>02 / SELECTED EXPERIENCE</span><span>THE WORK ↘</span></div>
          <div className='section-heading'><h2>Things I’ve<br /><em>helped build.</em></h2><p>Different challenges, one common thread: making ambitious ideas work in the real world.</p></div>
          <div className='experience-list'>{experience.map((item) => <article className='experience' key={item.company}><div className='experience-number'>/{item.number}</div><div className='experience-title'><h3>{item.company}</h3><span>{item.role}</span></div><div className='experience-details'><p>{item.description}</p><div className='tags'>{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><div className='experience-date'>{item.date}</div></article>)}</div>
        </section>

        <section className='feature wrap' aria-labelledby='feature-title'>
          <div className='feature-art' aria-hidden='true'><div className='feature-grid' /><div className='feature-ring ring-a' /><div className='feature-ring ring-b' /><div className='feature-center'>✳</div><span className='feature-art-label'>COMPUTER VISION<br />FIELD STUDY / 2025</span><span className='feature-art-mark'>↗</span></div>
          <div className='feature-copy'><div className='feature-kicker'>SELECTED PROJECT <span>↗</span></div><h2 id='feature-title'>A clearer view<br />from <em>above.</em></h2><p>How do you teach a drone to recognize a safe place to land? I explored that question with a hybrid semantic segmentation pipeline and clustering on aerial imagery.</p><div className='feature-stat'><strong>93%</strong><span>mean accuracy<br />on landing zone detection</span></div><div className='tags'><span>Computer vision</span><span>Transformers</span><span>DBSCAN</span></div></div>
        </section>

        <section className='toolbox section wrap'><div className='section-kicker'><span>03 / THE TOOLBOX</span><span>ALWAYS LEARNING ✳</span></div><div className='toolbox-grid'><h2>Tools for<br /><em>the curious.</em></h2><div className='skill-list'>{skills.map(([label, detail]) => <div className='skill-row' key={label}><span>{label}</span><p>{detail}</p></div>)}</div></div></section>

        <section className='contact section wrap' id='contact'><div className='section-kicker'><span>04 / SAY HELLO</span><span>YOUR TURN ↗</span></div><div className='contact-inner'><div><div className='contact-spark'>✳</div><h2>Have an idea?<br /><em>Let’s make it real.</em></h2><p>Good things start with a conversation. My inbox is open.</p><a className='button button-dark' href='mailto:vbothikar2001@gmail.com'>Get in touch <Arrow /></a></div><div className='contact-side'><span>FIND ME ELSEWHERE</span><a href='https://www.linkedin.com/in/vedantbothikar' target='_blank' rel='noreferrer'>LinkedIn <Arrow /></a><a href='https://github.com/vedantbothikar' target='_blank' rel='noreferrer'>GitHub <Arrow /></a><a href={`${process.env.PUBLIC_URL}/resume.pdf`} target='_blank' rel='noreferrer'>Résumé <Arrow /></a></div></div></section>
      </main>
      <footer className='footer wrap'><a className='brand' href='#top'>VB<span>✳</span></a><span>DESIGNED FOR THE CURIOUS.</span><a href='#top'>BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
