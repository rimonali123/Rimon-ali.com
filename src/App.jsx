import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Menu,
  X,
  Linkedin,
  Github,
  Facebook,
  Mail,
  MapPin,
  Megaphone,
  Target,
  PhoneCall,
  ShoppingBag,
  Share2,
  Handshake,
  Code2,
  Keyboard,
  User,
} from "lucide-react";
import {
  profile,
  skills,
  experience,
  education,
  projects,
  services,
} from "./data";

const links = [
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Services",
  "Contact",
];
const icons = [
  Megaphone,
  Target,
  PhoneCall,
  ShoppingBag,
  Share2,
  Handshake,
  Code2,
  Keyboard,
];
const social = { LinkedIn: Linkedin, GitHub: Github, Facebook };
const grad = "bg-gradient-to-r from-blue to-violet";

const Section = ({ id, title, children }) => (
  <motion.section
    id={id}
    aria-labelledby={`${id}-title`}
    className="mx-auto max-w-6xl px-5 py-20"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
  >
    <h2 id={`${id}-title`} className="mb-10 text-3xl md:text-4xl">
      {title}
    </h2>
    {children}
  </motion.section>
);

const Socials = () => (
  <ul className="flex gap-3">
    {Object.entries(social).map(([name, Icon]) => {
      const url = profile.socials[name];
      return (
        <li key={name}>
          <a
            href={url || "#contact"}
            {...(url && { target: "_blank", rel: "noreferrer" })}
            aria-label={url ? name : `${name} (link coming soon)`}
            className="glass grid h-11 w-11 place-items-center rounded-full text-white hover:border-blue"
          >
            <Icon size={18} />
          </a>
        </li>
      );
    })}
  </ul>
);

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4"
      >
        <a href="#top" className="font-display text-lg text-white">
          {profile.name}
        </a>
        <button
          className="text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <ul
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:gap-7 md:pt-0`}
        >
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-sm hover:text-white"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

// Signature element: business and technology skills circling one person
function Portrait() {
  const badges = [
    ["Marketing", "left-0 top-14"],
    ["TeleSales", "right-0 top-24"],
    ["E-commerce", "left-2 bottom-20"],
    ["Web", "right-10 bottom-12"],
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <motion.div
        aria-hidden
        className="absolute inset-6 rounded-full bg-[conic-gradient(from_0deg,#3d8bff,transparent_35%,#8f6bff,transparent_80%,#3d8bff)]"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
      />
      <div className="absolute inset-8 grid place-items-center overflow-hidden rounded-full bg-panel">
        {profile.photo ? (
          <img
            src={profile.photo}
            alt={profile.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-center">
            <User size={72} className="mx-auto" />
            <p className="mt-2 text-sm">Your photo here</p>
          </div>
        )}
      </div>
      {badges.map(([t, pos], i) => (
        <motion.span
          key={t}
          className={`glass absolute ${pos} rounded-full px-4 py-2 text-sm font-bold text-white`}
          animate={{ y: [0, -9, 0] }}
          transition={{ repeat: Infinity, duration: 4, delay: i * 0.7 }}
        >
          {t}
        </motion.span>
      ))}
    </div>
  );
}

const Hero = () => (
  <div id="top" className="relative overflow-hidden">
    <div
      aria-hidden
      className="absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-violet/20 blur-3xl"
    />
    <div className="relative mx-auto grid min-h-[85vh] max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2">
      <div>
        <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white">
          <span className="h-2 w-2 rounded-full bg-blue motion-safe:animate-pulse" />
          Available for Opportunities
        </p>
        <h1 className="mt-6 text-3xl leading-tight md:text-4xl">
          Hi, I'm <span className="text 7xl font-bold ">RIMON ALI.</span>
        </h1>
        <motion.p
          className="mt-5 font-display text-xl text-white md:text-2xl"
          initial="hide"
          animate="show"
          transition={{ staggerChildren: 0.09 }}
        >
          {profile.tagline.split(" ").map((w, i) => (
            <motion.span
              key={i}
              className="mr-2 inline-block"
              variants={{
                hide: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0 },
              }}
            >
              {w}
            </motion.span>
          ))}
        </motion.p>
        <p className="mt-5 max-w-xl leading-relaxed">{profile.intro}</p>
        <div className="my-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className={`${grad} rounded-full px-7 py-3 font-bold text-ink hover:brightness-110`}
          >
            Explore My Work
          </a>
          <a
            href="#contact"
            className="glass rounded-full px-7 py-3 font-bold text-white hover:border-blue"
          >
            Contact Me
          </a>
        </div>
        <Socials />
      </div>
      <Portrait />
    </div>
  </div>
);

// function ContactForm() {
//   const send = (e) => {
//     e.preventDefault();
//     const f = new FormData(e.currentTarget);
//     const body = `${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`;
//     window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
//   };
//   return (
//     <form onSubmit={send} className="glass space-y-4 rounded-3xl p-6">
//       <label className="block">
//         Your name
//         <input name="name" required className="field mt-1" />
//       </label>
//       <label className="block">
//         Your email
//         <input name="email" type="email" required className="field mt-1" />
//       </label>
//       <label className="block">
//         Message
//         <textarea name="message" rows="4" required className="field mt-1" />
//       </label>
//       <button className={`${grad} w-full rounded-full py-3 font-bold text-ink`}>
//         Open email draft
//       </button>
//     </form>
//   );
// }
function ContactForm() {
  const [status, setStatus] = useState("idle");

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const {
      VITE_EMAILJS_SERVICE_ID: service,
      VITE_EMAILJS_TEMPLATE_ID: template,
      VITE_EMAILJS_PUBLIC_KEY: publicKey,
    } = import.meta.env;

    setStatus("sending");
    try {
      await emailjs.sendForm(service, template, form, { publicKey });
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={send} className="glass space-y-4 rounded-3xl p-6">
      <label className="block">
        Your name
        <input name="name" required className="field mt-1" />
      </label>
      <label className="block">
        Your email
        <input name="email" type="email" required className="field mt-1" />
      </label>
      <label className="block">
        Message
        <textarea name="message" rows="4" required className="field mt-1" />
      </label>
      <button
        disabled={status === "sending"}
        className={`${grad} w-full rounded-full py-3 font-bold text-ink disabled:opacity-60`}
      >
        {status === "sending" ? "Sending message" : "Send message"}
      </button>
      <p role="status" className="text-center text-white">
        {status === "sent" && "Message sent. Thank you!"}
        {status === "error" &&
          `Your message wasn't sent. Please try again or email ${profile.email}.`}
      </p>
    </form>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Section id="about" title="Business sense, with a technical side">
          <div className="grid gap-8 text-lg leading-relaxed md:grid-cols-2">
            <p>
              My work sits where people and technology meet. I have experience
              in digital marketing, business development, telemarketing, sales
              and customer communication, and e-commerce management, alongside
              web technologies.
            </p>
            <p>
              I adapt to new roles, communicate clearly and approach problems
              practically. I'm studying Computer Science & Engineering and I'm
              always willing to learn what a business needs next.
            </p>
          </div>
        </Section>
        <Section id="skills" title="What I work with">
          <div className="grid gap-5 md:grid-cols-2">
            {Object.entries(skills).map(([group, list]) => (
              <div key={group} className="glass rounded-3xl p-6">
                <h3 className="mb-4 text-xl">{group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {list.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-sm transition hover:border-violet hover:text-white"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
        <Section id="experience" title="Where I've worked">
          <ol className="space-y-8 border-l border-blue/40 pl-7">
            {experience.map((j) => (
              <li key={j.company} className="relative">
                <span
                  aria-hidden
                  className={`${grad} absolute -left-[34px] top-2 h-3 w-3 rounded-full`}
                />
                <h3 className="text-xl">{j.role}</h3>
                <p className="font-bold text-blue">{j.company}</p>
                <p className="text-sm">{j.dates}</p>
                <p className="mt-2">{j.summary}</p>
              </li>
            ))}
          </ol>
          <h3 className="mb-6 mt-16 text-2xl">Education</h3>
          <ul className="grid gap-5 md:grid-cols-3">
            {education.map(([degree, school, when]) => (
              <li key={degree} className="border-t border-violet/50 pt-4">
                <h4 className="font-bold text-white">{degree}</h4>
                <p>{school}</p>
                <p className="text-sm text-blue">{when}</p>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="projects" title="Featured projects">
          <div className="grid gap-6 md:grid-cols-6">
            {projects.map((p, i) => (
              <motion.article
                key={p.title}
                whileHover={{ y: -6 }}
                className={`glass overflow-hidden rounded-3xl ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-60 w-full object-cover"
                  />
                ) : (
                  <div className="grid h-48 place-items-center bg-gradient-to-br from-blue/30 to-violet/30 text-sm text-white">
                    Project image hello
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg">{p.title}</h3>
                  <p className="mt-2">{p.text}</p>
                  {p.url && (
                    <a href={p.url} className="mt-3 inline-block text-blue">
                      View project
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </Section>
        <Section id="services" title="How I can help">
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {services.map((s, i) => {
              const Icon = icons[i];
              return (
                <li
                  key={s}
                  className="group flex items-center gap-4 border-b border-white/10 py-5 font-display text-lg text-white"
                >
                  <Icon className="text-blue transition group-hover:scale-125 group-hover:text-violet" />
                  {s}
                </li>
              );
            })}
          </ul>
        </Section>
        <Section id="contact" title="Get In Touch">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-5">
              <p className="text-lg">
                Have a role, a project or a business to grow? Send me a message.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 break-all text-white"
              >
                <Mail />
                {profile.email}
              </a>
              <p className="flex items-center gap-3">
                <MapPin />
                {profile.location}
              </p>
              <Socials />
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>
      <footer className="border-t border-white/10 py-8 text-center text-sm">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </MotionConfig>
  );
}
