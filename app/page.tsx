import Hero from "@/app/components/home/Hero";
import AboutSection from "@/app/components/home/AboutSection";
import MenuCategories from "@/app/components/home/MenuCategories";
import Specials from "@/app/components/home/Specials";
import Parallax from "@/app/components/home/Parallax";
import Testimonials from "@/app/components/home/Testimonials";
import InstagramSection from "@/app/components/home/InstagramSection";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <MenuCategories />
      <Specials />
      <Parallax />
      <Testimonials />
      <InstagramSection />
    </main>
  );
}
