import Head from "next/head";

import Page from "@/components/Page";
import Avatar from "@/components/Avatar";
import Header from "@/components/Header";
import Section from "@/components/Section";
import Button from "@/components/Button";
import Footer from "@/components/Footer";
import { Collapsed as SelfIntroCollapsed } from "@/components/SelfIntro";

export async function getStaticProps() {
  const buildDate = new Date().toISOString().split('T')[0];

  return {
    props: {
      buildDate,
    },
  };
}

export default function Home({ buildDate }) {
  return (
    <Page>
      <Head>
        <title>Souma 相馬</title>
      </Head>

      <Section>
        <Avatar
          srcSet={[
            '/avatars/-2.jpg',
            '/avatars/-1.jpg',
            '/avatars/0.jpg',
            '/avatars/1.jpg',
            '/avatars/2.jpg',
            '/avatars/3.jpg',
            '/avatars/4.jpg',
          ]}
          initPos={3}
        />
        <Header>
          Souma
          <br />
          相馬
        </Header>
      </Section>

      <Section>
        <Button
          icon="/sns/instagram.svg"
          href="https://www.instagram.com/soumasandesu_cos"
        >
          Instagram
          <br />
          <code>
            @soumasandesu_cos
          </code>
        </Button>
        <Button
          icon="/sns/threads.svg"
          href="https://www.threads.com/@soumasandesu_cos"
        >
          Threads
          <br />
          <code>
            @soumasandesu_cos
          </code>
        </Button>
        <Button
          icon="/sns/x.svg"
          disabled
        >
          X
          <br />
          <code>
            @
          </code>
        </Button>
        <Button
          icon="/sns/bluesky.svg"
          href="https://bsky.app/profile/soumasandesu.bsky.social"
        >
          Bluesky
          <br />
          <code>
            @soumasandesu.bsky.social
          </code>
        </Button>
        <Button
          icon="/sns/facebook.svg"
          href="https://www.facebook.com/scohuamralhiierpoooomni"
        >
          Facebook
          <br />
          <code>
            @scohuamralhiierpoooomni
          </code>
        </Button>
        <Button
          icon="/sns/github.svg"
          href="https://github.com/soumasandesu"
        >
          GitHub
          <br />
          <code>
            @soumasandesu
          </code>
        </Button>
      </Section>

      <Footer>
        {buildDate}
      </Footer>
    </Page>
  );
}
