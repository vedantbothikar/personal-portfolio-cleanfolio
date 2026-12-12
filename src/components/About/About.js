import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import { about } from '../../portfolio'
import './About.css'

const About = () => {
  const { name, role, description, resume, appleNeural, netflixNet, social } = about

  return (
    <div className='about center'>
      {name && (
        <h1>
          Hi, I am <span className='about__name'>{name}.</span>
        </h1>
      )}

      {role && <h2 className='about__role'>A {role}.</h2>}
      {/* <p className='about__desc'>{description && description}</p> */}

      {description &&
        description.map((desc) => (
          <p key={desc.id} className='about__desc'>
            {desc.text}
          </p>
        ))}

      <div className='about__contact center'>
        {resume && (
          <a href={resume} target='_blank' rel='noopener noreferrer'>
            <span type='button' className='btn btn--outline'>
              Resume
            </span>
          </a>
        )}
        {appleNeural && (
          <a href={appleNeural} target='_blank' rel='noopener noreferrer'>
            <span type='button' className='btn btn--outline'>
              Apple Neural
            </span>
          </a>
        )}

        {netflixNet && (
          <a href={netflixNet} target='_blank' rel='noopener noreferrer'>
            <span type='button' className='btn btn--outline'>
              Netflix NET
            </span>
          </a>
        )}

        {social && (
          <>
            {social.linkedin && (
              <a
                href={social.linkedin}
                aria-label='linkedin'
                className='link link--icon'
                target='_blank'
                rel='noopener noreferrer'
              >
                <LinkedInIcon />
              </a>
            )}

            {social.github && (
              <a
                href={social.github}
                aria-label='github'
                className='link link--icon'
                target='_blank'
                rel='noopener noreferrer'
              >
                <GitHubIcon />
              </a>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default About
