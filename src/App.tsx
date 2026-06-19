import { useEffect, useRef } from 'react';
import logoUrl from './assets/logo.png';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_065045_c44942da-53c6-4804-b734-f9e07fc22e08.mp4';

const EMAIL = '17718964612@163.com';

const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: `mailto:${EMAIL}` },
];

const skills = ['RAG', 'PyTorch', 'Transformers', 'LoRA', 'FastAPI', 'Docker', 'Qwen', 'DeepSeek'];
const marqueeSkills = [...skills, ...skills];

const projects = [
  {
    title: '长沙旅游 RAG 智能对话系统',
    period: '2025.01 - 2025.03',
    tags: ['RAG', 'BGE-M3', 'Rerank', 'Qwen2.5'],
    highlight: 'Top-5 命中率约 60% -> 78%，RAGAS 指标表现优秀，响应时间 <2s。',
  },
  {
    title: '电商评价分类系统',
    period: 'Prompt-Based Learning',
    tags: ['Prompt-Based Learning', 'BERT', 'Verbalizer'],
    highlight: '验证集 F1-Score 0.70，实现评价数据自动化分类，降低人工筛选成本。',
  },
  {
    title: 'ChatGLM6B + LoRA 信息抽取系统',
    period: 'LLM Fine-tuning',
    tags: ['LoRA', 'ChatGLM-6B', 'JSON Extraction'],
    highlight: '仅训练约 0.1% 参数，支持非结构化文本到结构化 JSON 的标准化输出。',
  },
];

function GlassLink({ children, className = '', href }: { children: React.ReactNode; className?: string; href: string }) {
  return (
    <a
      href={href}
      className={`hero-secondary liquid-glass inline-flex items-center justify-center rounded-full font-medium text-foreground transition duration-300 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 ${className}`}
    >
      {children}
    </a>
  );
}

function useVideoFadeLoop() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    let frameId = 0;
    let replayTimeout = 0;
    const fadeDuration = 0.5;

    const updateOpacity = () => {
      const { currentTime, duration } = video;
      let opacity = 1;

      if (currentTime < fadeDuration) {
        opacity = currentTime / fadeDuration;
      } else if (Number.isFinite(duration) && duration - currentTime < fadeDuration) {
        opacity = Math.max((duration - currentTime) / fadeDuration, 0);
      }

      video.style.opacity = String(Math.min(Math.max(opacity, 0), 1));
      frameId = requestAnimationFrame(updateOpacity);
    };

    const startLoop = () => {
      cancelAnimationFrame(frameId);
      video.style.opacity = '0';
      frameId = requestAnimationFrame(updateOpacity);
    };

    const replay = () => {
      cancelAnimationFrame(frameId);
      video.style.opacity = '0';
      replayTimeout = window.setTimeout(() => {
        video.currentTime = 0;
        void video.play();
        startLoop();
      }, 100);
    };

    video.addEventListener('play', startLoop);
    video.addEventListener('ended', replay);
    void video.play();

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(replayTimeout);
      video.removeEventListener('play', startLoop);
      video.removeEventListener('ended', replay);
    };
  }, []);

  return videoRef;
}

function Navbar() {
  return (
    <header role="banner" className="relative z-10 w-full">
      <nav className="flex w-full flex-row items-center justify-between px-5 py-5 sm:px-8">
        <a href="#" aria-label="Home" className="flex items-center">
          <img src={logoUrl} alt="Power AI" className="h-8 w-auto" />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-foreground/90 transition duration-200 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>

        <GlassLink href={`mailto:${EMAIL}`} className="px-4 py-2 text-sm">
          Email
        </GlassLink>
      </nav>
      <div className="mx-5 mt-[3px] h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent sm:mx-8" />
    </header>
  );
}

function SkillLogo({ name }: { name: string }) {
  return (
    <div className="flex shrink-0 items-center gap-3" id={name === 'RAG' ? 'stack' : undefined}>
      <span className="liquid-glass flex size-6 items-center justify-center rounded-lg text-xs font-semibold text-foreground/90">
        {name[0]}
      </span>
      <span className="text-base font-semibold text-foreground">{name}</span>
    </div>
  );
}

function SkillMarquee() {
  return (
    <div className="relative z-10 w-full pb-10">
      <div className="mx-auto flex max-w-5xl items-center gap-8 px-5 sm:gap-12 sm:px-8">
        <p className="shrink-0 text-sm leading-5 text-foreground/50">
          技术栈
        </p>
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-16">
            {marqueeSkills.map((skill, index) => (
              <SkillLogo key={`${skill}-${index}`} name={skill} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="liquid-glass flex min-h-[250px] flex-col rounded-[8px] bg-white/[0.018] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
      <p className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">{project.period}</p>
      <h3 className="mt-4 text-xl font-semibold leading-7 text-foreground">{project.title}</h3>
      <p className="mt-4 text-sm leading-7 text-hero-sub/85">{project.highlight}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-white/[0.045] px-3 py-1 text-xs font-medium text-foreground/75">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 scroll-mt-8 px-5 pb-20 pt-14 sm:px-8 lg:pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-foreground/45">Selected Projects</p>
            <h2 className="mt-4 max-w-xl font-headline text-4xl font-medium leading-tight text-foreground sm:text-5xl">
              AI systems built from data to deployment.
            </h2>
          </div>
          <div id="education" className="max-w-2xl text-sm leading-7 text-hero-sub/80 lg:justify-self-end">
            <p>
              李豪涛 · 湖南第一师范人工智能本科。聚焦 RAG、Prompt Engineering、大模型微调与
              PyTorch / Transformers 工程实践，希望把模型能力落到真实业务场景里。
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const videoRef = useVideoFadeLoop();

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-0"
          src={VIDEO_URL}
          muted
          playsInline
          preload="auto"
        />
      </div>

      <section className="relative z-10 flex min-h-screen flex-col overflow-visible">
        <Navbar />

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[527px] w-[984px] -translate-x-1/2 -translate-y-1/2 bg-gray-950 opacity-90 blur-[82px]" />

        <div className="relative z-10 flex flex-1 items-center justify-center px-5 text-center sm:px-8">
          <div className="flex flex-col items-center">
            <p className="liquid-glass rounded-full px-4 py-2 text-sm font-medium text-foreground/80">
              李豪涛 · AI / LLM Engineer
            </p>
            <h1 className="mt-4 font-headline text-[80px] font-normal leading-[1.02] tracking-[-0.024em] text-foreground sm:text-[120px] md:text-[160px] lg:text-[220px]">
              Power{' '}
              <span className="bg-[linear-gradient(to_left,#6366f1,#a855f7,#fcd34d)] bg-clip-text text-transparent">
                AI
              </span>
            </h1>
            <p className="mt-[9px] max-w-xl text-lg leading-8 text-hero-sub opacity-80">
              湖南第一师范 · 人工智能本科
              <br />
              Focused on RAG, Prompt Engineering, 大模型微调, PyTorch / Transformers
            </p>
            <GlassLink href="#projects" className="mt-[25px] px-[29px] py-[24px] text-base">
              View Projects / 查看项目
            </GlassLink>
          </div>
        </div>

        <SkillMarquee />
      </section>

      <ProjectsSection />
    </main>
  );
}
