import Head from 'next/head';
import Link from 'next/link';
import styled from 'styled-components';
import { GetStaticProps, GetStaticPaths } from 'next';
import {
  getProjectByAlias,
  getProjectById,
  getCategoryById,
  projects,
  Project,
  Category,
} from '../../lib/projectsData';
import { ParsedUrlQuery } from 'querystring';

const Container = styled.div`
  max-width: 900px;
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #a0a0a0;
  text-decoration: none;
  font-size: 0.95rem;
  margin-bottom: 32px;
  transition: color 0.2s ease;

  &:hover {
    color: #fff;
  }
`;

const Header = styled.header`
  margin-bottom: 48px;
`;

const ProjectTitle = styled.h1`
  margin: 0 0 16px;
  font-size: clamp(2rem, 3vw, 3rem);
`;

const ProjectMeta = styled.div`
  display: flex;
  gap: 24px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 24px;
  color: #a0a0a0;
  font-size: 0.95rem;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ProjectImage = styled.img`
  width: 100%;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  margin-bottom: 48px;
  aspect-ratio: 16 / 9;
  object-fit: cover;
`;

const Content = styled.div`
  display: grid;
  gap: 48px;
  grid-template-columns: 2fr 1fr;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const SectionTitle = styled.h2`
  margin: 0;
  font-size: 1.3rem;
`;

const SectionText = styled.p`
  color: #c9c9c9;
  line-height: 1.8;
  margin: 0;
`;

const Sidebar = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const Card = styled.div`
  padding: 24px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
`;

const CardTitle = styled.h3`
  margin: 0 0 16px;
  font-size: 1.1rem;
`;

const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Tag = styled.span`
  font-size: 0.85rem;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  color: #d0d0d0;
`;

const CategoryLink = styled(Link)`
  display: inline-block;
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: #fff;
  text-decoration: none;
  font-size: 0.95rem;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
  }
`;

const RelatedProjects = styled.div`
  display: grid;
  gap: 12px;
`;

const RelatedProjectLink = styled(Link)`
  padding: 12px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  color: #fff;
  text-decoration: none;
  font-size: 0.9rem;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }
`;

const FeatureList = styled.ul`
  margin: 0;
  padding-left: 1.2rem;
  color: #c9c9c9;
  line-height: 1.8;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 16px;

  h1 {
    margin: 0;
  }
`;

const Logo = styled.img`
  width: 88px;
  height: 88px;
  object-fit: cover;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  flex-shrink: 0;
`;

const GalleryGrid = styled.div<{ $portrait?: boolean }>`
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(
    auto-fill,
    minmax(${(props) => (props.$portrait ? '150px' : '200px')}, 1fr)
  );

  a {
    display: block;
    overflow: hidden;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(255, 255, 255, 0.03);
  }

  img {
    width: 100%;
    aspect-ratio: ${(props) => (props.$portrait ? '9 / 19' : '4 / 3')};
    object-fit: contain;
    background: rgba(0, 0, 0, 0.35);
    transition: transform 0.3s ease;
  }

  a:hover img {
    transform: scale(1.04);
  }
`;

const TextLink = styled(Link)`
  color: #00999a;

  &:hover {
    text-decoration: underline;
  }
`;

const Note = styled.p`
  margin: 0;
  padding: 14px 18px;
  border-left: 3px solid #00999a;
  background: rgba(255, 255, 255, 0.03);
  color: #c9c9c9;
  line-height: 1.7;
`;

const ExtensionList = styled.div`
  display: grid;
  gap: 12px;
`;

const Extension = styled.div`
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.02);

  h3 {
    margin: 0 0 6px;
    font-size: 1rem;
  }

  p {
    margin: 0 0 10px;
    color: #c9c9c9;
    line-height: 1.6;
  }
`;

const InlineLinks = styled.div`
  display: flex;
  gap: 16px;
  font-size: 0.9rem;

  a {
    color: #00999a;
  }

  a:hover {
    text-decoration: underline;
  }
`;

const DownloadButton = styled.a`
  display: block;
  padding: 12px 16px;
  margin-bottom: 10px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  text-align: center;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.14);
  }
`;

const SmallText = styled.p`
  margin: 12px 0 0;
  font-size: 0.85rem;
  color: #a0a0a0;
  line-height: 1.6;

  a {
    color: #00999a;
  }
`;

interface PageProps {
  project: Project;
  category: Category;
  relatedProjects: Project[];
  parent?: Pick<Project, 'id' | 'title'> | null;
  redirectFrom?: string;
}

interface JsonLd {
  '@context': string;
  '@type': string;
  name: string;
  description: string;
  image?: string;
  datePublished: string;
  creator: {
    '@type': string;
    name: string;
    url: string;
  };
  keywords: string;
  inLanguage: string;
}

export default function ProjectPage({
  project,
  category,
  relatedProjects,
  parent,
  redirectFrom,
}: PageProps) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://spacecorp.nl';
  const projectUrl = `${baseUrl}/projects/${project.id}`;

  if (redirectFrom) {
    return (
      <>
        <Head>
          <title>{`${project.title} | Space Corp Projects`}</title>
          <meta httpEquiv="refresh" content={`0; url=/projects/${project.id}`} />
          <link rel="canonical" href={projectUrl} />
          <meta name="robots" content="noindex, follow" />
        </Head>
        <Container>
          <SectionText>
            This page has moved to <Link href={`/projects/${project.id}`}>{project.title}</Link>.
          </SectionText>
        </Container>
      </>
    );
  }

  const addon = project.addon;
  const logo = project.logo || addon?.logo;
  const shareImage = project.image || logo;
  const hasGeneralDetails = !addon && !!(project.highlights || project.gallery || project.note);
  const jsonLd: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.longDescription,
    image: shareImage ? `${baseUrl}${shareImage}` : undefined,
    datePublished: project?.date || null,
    creator: {
      '@type': 'Organization',
      name: 'Space Corp',
      url: baseUrl,
    },
    keywords: project.tags.join(', '),
    inLanguage: 'en-US',
  };

  return (
    <>
      <Head>
        <title>{`${project.title} | Space Corp Projects`}</title>
        <meta name="description" content={project.longDescription || project.description} />
        <meta name="keywords" content={project.tags.join(', ')} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={projectUrl} />
        <meta property="og:title" content={`${project.title} | Space Corp`} />
        <meta property="og:description" content={project.longDescription || project.description} />
        {shareImage && <meta property="og:image" content={`${baseUrl}${shareImage}`} />}

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${project.title} | Space Corp`} />
        <meta name="twitter:description" content={project.longDescription || project.description} />
        {shareImage && <meta name="twitter:image" content={`${baseUrl}${shareImage}`} />}

        {/* Canonical URL */}
        <link rel="canonical" href={projectUrl} />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Additional Meta Tags */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Space Corp" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <Container>
        <BackLink href="/projects">← Back to projects</BackLink>

        <Header>
          <TitleRow>
            {logo && <Logo src={logo} alt={`${project.title} logo`} />}
            <ProjectTitle>{project.title}</ProjectTitle>
          </TitleRow>
          <ProjectMeta>
            <MetaItem>{category.title}</MetaItem>
          </ProjectMeta>
        </Header>

        {project.image && !addon && !project.gallery && (
          <ProjectImage src={project.image} alt={project.title} />
        )}

        <Content>
          <MainContent>
            <Section>
              <SectionTitle>About</SectionTitle>
              <SectionText>{project.longDescription}</SectionText>
            </Section>

            {hasGeneralDetails && (
              <>
                {project.highlights && (
                  <Section>
                    <SectionTitle>Highlights</SectionTitle>
                    <FeatureList>
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </FeatureList>
                  </Section>
                )}

                {project.gallery && project.gallery.length > 0 && (
                  <Section>
                    <SectionTitle>Gallery</SectionTitle>
                    <GalleryGrid $portrait={project.galleryStyle === 'portrait'}>
                      {project.gallery.map((image) => (
                        <a key={image.src} href={image.src} target="_blank" rel="noopener">
                          <img src={image.src} alt={image.alt} loading="lazy" />
                        </a>
                      ))}
                    </GalleryGrid>
                  </Section>
                )}

                {project.note && <Note>{project.note}</Note>}

                {project.cta && (
                  <Section>
                    <SectionText>
                      <a
                        href={project.cta.href}
                        target="_blank"
                        rel="noopener"
                        style={{ color: '#00999a' }}
                      >
                        {project.cta.label}
                      </a>
                    </SectionText>
                  </Section>
                )}
              </>
            )}

            {addon && (
              <>
                {addon.parent && parent && (
                  <Note>
                    {addon.note} Get{' '}
                    <TextLink href={`/projects/${parent.id}`}>{parent.title}</TextLink> first.
                  </Note>
                )}

                <Section>
                  <SectionTitle>
                    {addon.legacy ? 'What it did' : 'Why you will love it'}
                  </SectionTitle>
                  <FeatureList>
                    {addon.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </FeatureList>
                </Section>

                {addon.gallery && addon.gallery.length > 0 && (
                  <Section>
                    <SectionTitle>Gallery</SectionTitle>
                    <GalleryGrid>
                      {addon.gallery.map((image) => (
                        <a key={image.src} href={image.src} target="_blank" rel="noopener">
                          <img src={image.src} alt={image.alt} loading="lazy" />
                        </a>
                      ))}
                    </GalleryGrid>
                  </Section>
                )}

                {addon.extensions && addon.extensions.length > 0 && (
                  <Section>
                    <SectionTitle>Window packs</SectionTitle>
                    <ExtensionList>
                      {addon.extensions.map((extension) => (
                        <Extension key={extension.title}>
                          <h3>
                            {extension.id ? (
                              <TextLink href={`/projects/${extension.id}`}>
                                {extension.title}
                              </TextLink>
                            ) : (
                              extension.title
                            )}
                          </h3>
                          <p>{extension.description}</p>
                          <InlineLinks>
                            {extension.curseforge && (
                              <a href={extension.curseforge} target="_blank" rel="noopener">
                                {extension.title} on CurseForge
                              </a>
                            )}
                            {extension.wago && (
                              <a href={extension.wago} target="_blank" rel="noopener">
                                on Wago
                              </a>
                            )}
                          </InlineLinks>
                        </Extension>
                      ))}
                    </ExtensionList>
                  </Section>
                )}

                {addon.note && !addon.parent && <Note>{addon.note}</Note>}

                <Section>
                  <SectionTitle>Download</SectionTitle>
                  <SectionText>
                    {addon.legacy
                      ? `${project.title} is no longer updated, but you can still find it on `
                      : `Install ${project.title} for free from `}
                    <a
                      href={addon.curseforge}
                      target="_blank"
                      rel="noopener"
                      style={{ color: '#00999a' }}
                    >
                      CurseForge
                    </a>
                    {addon.wago && (
                      <>
                        {' '}
                        or{' '}
                        <a
                          href={addon.wago}
                          target="_blank"
                          rel="noopener"
                          style={{ color: '#00999a' }}
                        >
                          Wago Addons
                        </a>
                      </>
                    )}
                    {addon.legacy ? '.' : ', or with any addon manager that uses them.'}
                  </SectionText>
                </Section>
              </>
            )}

            <Section>
              <SectionTitle>Category</SectionTitle>
              <div>
                <CategoryLink href={`/projects#${project.category}`}>{category.title}</CategoryLink>
              </div>
            </Section>
          </MainContent>

          <Sidebar>
            {addon && (
              <Card>
                <CardTitle>{addon.legacy ? 'Find it' : 'Download'}</CardTitle>
                <DownloadButton href={addon.curseforge} target="_blank" rel="noopener">
                  {addon.legacy ? 'View' : 'Get'} {project.title} on CurseForge
                </DownloadButton>
                {addon.wago && (
                  <DownloadButton href={addon.wago} target="_blank" rel="noopener">
                    Get {project.title} on Wago
                  </DownloadButton>
                )}
                <SmallText>Works on: {addon.gameVersions.join(', ')}.</SmallText>
                {!addon.legacy && (
                  <SmallText>
                    © Space Corp. All rights reserved. See the{' '}
                    <Link href="/addons/license">addon license</Link>.
                  </SmallText>
                )}
              </Card>
            )}

            {!addon && (project.cta || project.links) && (
              <Card>
                <CardTitle>Get it</CardTitle>
                {project.cta && (
                  <DownloadButton href={project.cta.href} target="_blank" rel="noopener">
                    {project.cta.label}
                  </DownloadButton>
                )}
                {project.links?.web && project.links.web !== project.cta?.href && (
                  <DownloadButton href={project.links.web} target="_blank" rel="noopener">
                    Visit the website
                  </DownloadButton>
                )}
                {project.links?.appleStore && (
                  <DownloadButton href={project.links.appleStore} target="_blank" rel="noopener">
                    Download on the App Store
                  </DownloadButton>
                )}
                {project.links?.playStore && (
                  <DownloadButton href={project.links.playStore} target="_blank" rel="noopener">
                    Get it on Google Play
                  </DownloadButton>
                )}
                {project.links?.source && (
                  <DownloadButton href={project.links.source} target="_blank" rel="noopener">
                    View the source
                  </DownloadButton>
                )}
                {project.collaboration && project.collaboration.length > 0 && (
                  <SmallText>
                    Made together with{' '}
                    {project.collaboration.map((partner, index) => (
                      <span key={partner.name}>
                        {index > 0 && ', '}
                        {partner.web ? (
                          <a href={partner.web} target="_blank" rel="noopener">
                            {partner.name}
                          </a>
                        ) : (
                          partner.name
                        )}
                      </span>
                    ))}
                    .
                  </SmallText>
                )}
              </Card>
            )}

            <Card>
              <CardTitle>Tags</CardTitle>
              <TagContainer>
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </TagContainer>
            </Card>

            {relatedProjects.length > 0 && (
              <Card>
                <CardTitle>Related Projects</CardTitle>
                <RelatedProjects>
                  {relatedProjects.map((relatedProject) => (
                    <RelatedProjectLink
                      key={relatedProject.id}
                      href={`/projects/${relatedProject.id}`}
                    >
                      {relatedProject.title}
                    </RelatedProjectLink>
                  ))}
                </RelatedProjects>
              </Card>
            )}
          </Sidebar>
        </Content>
      </Container>
    </>
  );
}

interface Params extends ParsedUrlQuery {
  id: string;
}

export const getStaticProps: GetStaticProps<PageProps, Params> = ({ params }) => {
  const id = params?.id || '';
  const project = getProjectById(id) || getProjectByAlias(id);

  if (!project) {
    return {
      notFound: true,
    };
  }

  const category = getCategoryById(project.category);
  if (!category) {
    return {
      notFound: true,
    };
  }

  const categoryProjects = projects.filter(
    (p) => p.category === project.category && p.id !== project.id
  );

  const parentProject = project.addon?.parent ? getProjectById(project.addon.parent) : undefined;
  const parent = parentProject ? { id: parentProject.id, title: parentProject.title } : null;

  // Up to 3 related, visible projects from the same category, starting with family members
  const family = (p: Project) =>
    p.id === project.addon?.parent ||
    p.addon?.parent === project.id ||
    (!!project.addon?.parent && p.addon?.parent === project.addon.parent);
  const relatedProjects = categoryProjects
    .filter((p) => !p.hidden && !p.addon?.legacy)
    .sort((a, b) => Number(family(b)) - Number(family(a)))
    .slice(0, 3);

  return {
    props: {
      project,
      category,
      relatedProjects,
      parent,
      ...(project.id !== id ? { redirectFrom: id } : {}),
    },
  };
};

export const getStaticPaths: GetStaticPaths<Params> = () => {
  const ids = projects.flatMap((project) => [project.id, ...(project.aliases || [])]);
  const paths = ids.map((id) => ({
    params: { id },
  }));

  return {
    paths,
    fallback: false,
  };
};
