import About from "@/components/about";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import GithubHistory from "@/components/github-history";
import Intro from "@/components/intro";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import { getGithubHistory } from "@/lib/github";

export default async function Home() {
  const githubHistory = await getGithubHistory();

  return (
    <main className="mx-auto flex max-w-[68rem] flex-col gap-20 px-4 sm:gap-40 sm:px-8">
      <Intro />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <GithubHistory {...githubHistory} />
      <Contact />
    </main>
  );
}
