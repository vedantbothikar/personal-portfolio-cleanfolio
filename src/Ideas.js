import { useEffect } from 'react'
import './App.css'

// Add future concepts here: each entry becomes a card with its own PDF cover.
const ideas = [
  {
    number: '01', category: 'AI INFRASTRUCTURE', title: 'Apple Neural',
    description: 'A private AI computer for the home — a shared local intelligence layer for the Apple ecosystem.',
    image: 'concept-covers/apple-neural.png', pdf: 'apple_neural.pdf', accent: 'apple',
  },
  {
    number: '02', category: 'ENTERTAINMENT & COMMUNITY', title: 'Netflix NET',
    description: 'A neighborhood room for stories, food, and company — reimagining streaming as a shared experience.',
    image: 'concept-covers/netflix-net.png', pdf: 'netflix-net.pdf', accent: 'netflix',
  },
]

function Ideas() {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://platform.twitter.com/widgets.js'
    script.async = true
    document.body.appendChild(script)
    return () => { script.remove() }
  }, [])

  return (
    <div className='site ideas-page' id='top'>
      <a className='skip-link' href='#main'>Skip to content</a>
      <header className='header wrap'>
        <a className='brand' href='/' aria-label='Vedant Bothikar, home'>VB<span>✳</span></a>
        <nav aria-label='Main navigation'><a href='/#work'>Work</a><a href='/#about'>About</a><a href='/ideas' aria-current='page'>Ideas</a><a href='/#contact'>Contact</a></nav>
        <a className='header-resume' href={`${process.env.PUBLIC_URL}/resume.pdf`} target='_blank' rel='noreferrer'>Résumé <span aria-hidden='true'>↗</span></a>
      </header>
      <main id='main' className='wrap'>
        <div className='ideas-hero'>
          <a className='ideas-back' href='/'>← BACK TO PORTFOLIO</a>
          <div className='ideas-hero-layout'><div><div className='eyebrow'><span className='status-dot' /> AN INDEPENDENT IDEA SPACE</div><h1>What if<span className='period'>.</span><br /><em>Why not?</em></h1></div><div className='ideas-intro'><span className='ideas-asterisk' aria-hidden='true'>✳</span><p>I’m always exploring ideas, concepts, and the possibilities around them. Here, I turn those curiosities into product and business concepts — a place to think out loud and imagine what could be.</p><p className='ideas-disclaimer'>INDEPENDENT CONCEPTS · NOT AFFILIATED WITH THE COMPANIES FEATURED</p></div></div>
        </div>
        <div className='section-kicker ideas-list-heading'><span>THE CONCEPT COLLECTION</span><span>EXPLORE THE IDEAS ↘</span></div>
        <div className='ideas-grid'>{ideas.map(idea => <article className={`idea-card ${idea.accent}`} key={idea.number}>
          <a className='idea-preview' href={`${process.env.PUBLIC_URL}/${idea.pdf}`} target='_blank' rel='noreferrer' aria-label={`Open ${idea.title} concept PDF`}><span className='preview-index'>CONCEPT / {idea.number}</span><img src={`${process.env.PUBLIC_URL}/${idea.image}`} alt={`Cover of the ${idea.title} concept PDF`} /><span className='preview-action'>VIEW CONCEPT ↗</span></a>
          <div className='idea-card-meta'><span>{idea.category}</span><span>/{idea.number}</span></div><h2>{idea.title}</h2><p>{idea.description}</p><a className='idea-read' href={`${process.env.PUBLIC_URL}/${idea.pdf}`} target='_blank' rel='noreferrer'>Explore the concept <span aria-hidden='true'>↗</span></a>
        </article>)}</div>
        <section className='social-posts' aria-labelledby='social-posts-title'><div className='section-kicker'><span>FROM THE CONVERSATION</span><span>SHARED ON X ↗</span></div><div className='social-heading'><h2 id='social-posts-title'>Ideas out in<br /><em>the world.</em></h2><p>A glimpse at the conversations around these concepts.</p></div><div className='social-grid'><div className='social-embed'><blockquote className='twitter-tweet' data-theme='dark'><a href='https://x.com/vedantbothikar/status/2107943758524481657'>View the first post on X ↗</a></blockquote></div><div className='social-embed'><blockquote className='twitter-tweet' data-theme='dark'><a href='https://x.com/vedantbothikar/status/2131657069547925915'>View the second post on X ↗</a></blockquote></div></div></section>
        <div className='ideas-more'><span aria-hidden='true'>✳</span><div><small>THE COLLECTION IS GROWING</small><h2>More ideas in orbit<span>.</span></h2><p>New questions, new possibilities. More concepts are on their way.</p></div></div>
      </main>
      <footer className='footer wrap'><a className='brand' href='/'>VB<span>✳</span></a><span>DESIGNED FOR THE CURIOUS.</span><a href='#top'>BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default Ideas
