import Image from 'next/image';
import Link from 'next/link';
import styl from './ProjectCard.module.scss';

function ProjectCard({ id, title, image, imageFit = 'cover', video, description, points, link, website, vouchedBy = [] }) {
  return (
    <div className={styl.projectCard} key={id}>
      <div className={`${styl.projectImage} ${imageFit === 'contain' ? styl.contain : ''}`}>
        {image && (
          <Image
            src={image}
            fill
            style={imageFit === 'contain' ? { objectFit: 'contain' } : { objectFit: 'cover', objectPosition: 'left top' }}
            alt={title}
            sizes="(max-width: 768px) 70vw, 20vw"
          />
        )}
        {!image && !video && (
          <div className={styl.placeholder}>
            <span>{title.split(':')[0]}</span>
          </div>
        )}
        {video && (
          <video
            style={{ objectFit: 'cover', objectPosition: 'left top', position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            muted
            autoPlay
            loop
          >
            <source src={video} type="video/webm" />
          </video>
        )}
      </div>
      <div className={styl.projectAbout}>
        <div className={styl.projectText}>
          <h3>{title}</h3>
          {description && (
            <p>
              {description}
            </p>
          )}
          {points && points.length > 0 && (
            <ul className={styl.projectPoints}>
              {points.map((point, idx) => (<li key={`point-${idx}`}>{point}</li>))}
            </ul>
          )}
          {vouchedBy.length > 0 && (
            <p className={styl.vouchedBy}>
              ★ Vouched for by {vouchedBy.join(', ')}
            </p>
          )}
        </div>
        <div className={styl.projectLinks}>
          {link
            ? (
              <button>
                <Link href={link}>
                  Case study
                </Link>
              </button>
            ) : (
              <button disabled> Case study in progress</button>
            )}
          {website && (
            <button>
              <a href={website} target="_blank" key={id}>
                Visit site
              </a>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;