import styled from 'styled-components';
import Head from 'next/head';
import Link from 'next/link';
import { NextPage } from 'next';
import { PageTitle } from '../../components/UI/PageTitle';
import { Text } from '../../components/UI/Text';
import { projects } from '../../lib/projectsData';

const DateChanged = styled.em`
  font-family: var(--font-spacecorp), sans-serif;
  font-weight: 300;
  color: #ababab;
  font-style: normal;
  margin-top: -1rem;
  margin-bottom: 2rem;
  display: block;
`;

const Notice = styled.div`
  max-width: 780px;
  padding: 24px 28px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.03);
  font-size: 1.15rem;
  line-height: 1.7;
  color: #fff;
`;

const List = styled.ul`
  max-width: 780px;
  color: #b0b0b0;
  line-height: 1.85;
  padding-left: 1.2rem;

  a {
    color: #00999a;
  }
`;

const addons = projects.filter((project) => project.addon && !project.addon.legacy);

const AddonLicense: NextPage = () => {
  return (
    <>
      <Head>
        <title>Addon license | Space Corp</title>
        <meta
          name="description"
          content="License for the World of Warcraft addons made by Space Corp: All Rights Reserved, Copyright Space Corp."
        />
        <link rel="canonical" href="https://spacecorp.nl/addons/license" />
      </Head>
      <PageTitle>Addon license</PageTitle>
      <DateChanged>
        Date changed: <time dateTime="2026-12-11">December 11, 2026</time>
      </DateChanged>

      <Notice>
        All Rights Reserved.
        <br />
        Copyright © Space Corp.
      </Notice>

      <h2>What this covers</h2>
      <Text>
        This license applies to the World of Warcraft addons made by Space Corp, including all of
        their code, texts, artwork and other files, and to every window pack and extension of these
        addons:
      </Text>
      <List>
        {addons.map((addon) => (
          <li key={addon.id}>
            <Link href={`/projects/${addon.id}`}>{addon.title}</Link>
          </li>
        ))}
      </List>

      <h2>What you can do</h2>
      <Text>
        You are welcome to download the addons from CurseForge or Wago, or through an addon manager
        that installs them from there, and to use them for free while you play World of Warcraft.
        You may talk about them, stream them and share links to their CurseForge or Wago pages.
      </Text>

      <h2>What you cannot do</h2>
      <Text>
        Without written permission from Space Corp, you may not copy, modify, redistribute,
        re-upload, republish or sell the addons or any part of them, and you may not use their code,
        texts or artwork in other projects.
      </Text>

      <h2>Questions and permission</h2>
      <Text>
        Would you like to use something from one of our addons, or do you have a question about this
        license? Please get in touch through the <Link href="/contact">contact page</Link>.
      </Text>
    </>
  );
};

export default AddonLicense;
