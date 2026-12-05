import AboutCTA from "../../../components/user/about/AboutCTA";
import AboutHero from "../../../components/user/about/AboutHero";
import ExperienceCategories from "../../../components/user/about/ExperienceCategories";
import OurMission from "../../../components/user/about/OurMission";
import OurStory from "../../../components/user/about/OurStory";

const About = () => {
  return (
    <main>
      <AboutHero />
      <OurStory />
      <ExperienceCategories />
      <OurMission />
      <AboutCTA />
    </main>
  );
};

export default About;
