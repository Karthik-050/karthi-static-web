(() => {
  'use strict';

  /* ---------- Project Data ---------- */
  const PROJECTS = {
    'exam-monitoring': {
      num: 'PRJ-01',
      category: 'AI / ML',
      title: 'ML-Based Exam Monitoring & Plagiarism Detection',
      desc: 'An applied machine learning project focused on supporting exam integrity through automated monitoring and plagiarism analysis workflows.',
      points: [
        'Applies ML-based analysis to detect irregular activity and similarity patterns.',
        'Integrates model inference with a structured web/API backend.',
        'Designed to reduce manual review effort during online assessments.'
      ],
      stack: ['Python', 'Machine Learning', 'Flask / FastAPI', 'MySQL / MongoDB']
    },
    'soc-lab': {
      num: 'PRJ-02',
      category: 'Cybersecurity',
      title: 'SOC Security Lab',
      desc: 'A controlled security operations practice environment for exploring network visibility, vulnerability assessment, packet inspection, and threat analysis.',
      points: [
        'Simulates core SOC workflows including reconnaissance and traffic capture.',
        'Uses network scanning and web auditing tools to identify weaknesses.',
        'Supports hands-on practice in digital forensics and reverse engineering.'
      ],
      stack: ['Kali Linux', 'Nmap', 'Wireshark', 'Metasploit', 'Gobuster / Nikto / Hydra']
    },
    'aws-ec2': {
      num: 'PRJ-03',
      category: 'Cloud Computing',
      title: 'AWS EC2 Website Deployment',
      desc: 'Cloud-hosted website deployment demonstrating Linux server administration, access control, persistent addressing, and production web serving on AWS.',
      points: [
        'Provisions and manages Linux instances using SSH and AWS CLI.',
        'Configures inbound/outbound rules with AWS Security Groups.',
        'Assigns Elastic IP and serves static or dynamic content via Apache/Nginx.'
      ],
      stack: ['AWS EC2', 'Security Groups', 'Elastic IP', 'SSH & AWS CLI', 'Apache / Nginx']
    },
    'docker-apps': {
      num: 'PRJ-04',
      category: 'DevOps',
      title: 'Dockerized Applications',
      desc: 'Packaged application environments built with Docker and Docker Compose for consistent execution across development, testing, and deployment.',
      points: [
        'Isolates services and dependencies inside reproducible container images.',
        'Orchestrates multi-container stacks using Docker Compose.',
        'Prepares applications for automated CI/CD delivery and monitoring.'
      ],
      stack: ['Docker', 'Docker Compose', 'Git & GitHub', 'Jenkins CI/CD', 'Prometheus & Grafana']
    },
    'women-safety': {
      num: 'PRJ-05',
      category: 'Impact App',
      title: 'Women Safety SOS System',
      desc: 'A safety-oriented software solution designed to streamline emergency alert workflows with a responsive interface and dependable backend logic.',
      points: [
        'Prioritizes quick, low-friction SOS interaction for urgent scenarios.',
        'Connects front-end web controls to a structured Python API backend.',
        'Focuses on reliability, clarity, and practical real-world usability.'
      ],
      stack: ['Python', 'Flask / FastAPI', 'JavaScript', 'HTML & CSS', 'Database']
    },
    'ai-agent': {
      num: 'PRJ-06',
      category: 'AI Agent',
      title: 'Personal AI Agent',
      desc: 'An intelligent personal assistant project exploring task automation, structured reasoning, and practical AI tooling for everyday developer workflows.',
      points: [
        'Combines Python backend workflows with intelligent decision logic.',
        'Designed for extensible tool integration and task assistance.',
        'Bridges software engineering fundamentals with modern AI/ML capabilities.'
      ],
      stack: ['Python', 'Machine Learning', 'FastAPI / Flask', 'Automation']
    }
  };

  /* ---------- Theme Toggle ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('ke-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('ke-theme', next);
  });

  /* ---------- Mobile Menu ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  const closeMenu = () => {
    navMenu?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = navMenu?.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });

  navMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  /* ---------- Active Nav Scroll Spy ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((l) => {
              l.classList.toggle('active', l.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ---------- Reveal on Scroll ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Skill Filters ---------- */
  const skillButtons = Array.from(document.querySelectorAll('[data-skill-filter]'));
  const skillCards = Array.from(document.querySelectorAll('[data-skill-category]'));

  skillButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-skill-filter');
      skillButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      skillCards.forEach((card) => {
        const show = filter === 'all' || card.getAttribute('data-skill-category') === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- Project Filters ---------- */
  const projectButtons = Array.from(document.querySelectorAll('[data-project-filter]'));
  const projectCards = Array.from(document.querySelectorAll('[data-project-category]'));

  projectButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-project-filter');
      projectButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      projectCards.forEach((card) => {
        const show = filter === 'all' || card.getAttribute('data-project-category') === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- Project Detail Modal ---------- */
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalNum = document.getElementById('modal-num');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalPoints = document.getElementById('modal-points');
  const modalStack = document.getElementById('modal-stack');
  let lastTrigger = null;

  const openModal = (id, trigger) => {
    const data = PROJECTS[id];
    if (!data || !modal) return;
    lastTrigger = trigger || null;

    modalNum.textContent = data.num;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalPoints.innerHTML = '';
    data.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      modalPoints.appendChild(li);
    });

    modalStack.innerHTML = '';
    data.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    lastTrigger?.focus();
  };

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-open-project'), btn);
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeMenu();
    }
  });

  /* ---------- Interactive Terminal ---------- */
  const termOutput = document.getElementById('terminal-output');
  const termForm = document.getElementById('terminal-form');
  const termInput = document.getElementById('terminal-input');

  const COMMANDS = {
    help: () => 'Available commands: whoami, skills, projects, focus, motto, clear',
    whoami: () => 'Karthikeyan E — Aspiring Technology Entrepreneur\nCLOUD COMPUTING | DEVOPS | CYBERSECURITY | AI/ML',
    skills: () =>
      [
        'cloud/    AWS (EC2, Security Groups, Elastic IP), Linux, SSH, AWS CLI, Apache/Nginx',
        'devops/   Docker, Compose, Jenkins, Git/GitHub, Maven, Ansible, Prometheus, Grafana',
        'sec/      Kali Linux, Nmap, Metasploit, VAPT, Wireshark, Gobuster, Nikto, Hydra, Ghidra',
        'dev/      Python, Flask, FastAPI, JS/HTML/CSS, MySQL, MongoDB, Machine Learning'
      ].join('\n'),
    projects: () =>
      [
        '01. ML-Based Exam Monitoring & Plagiarism Detection',
        '02. SOC Security Lab',
        '03. AWS EC2 Website Deployment',
        '04. Dockerized Applications',
        '05. Women Safety SOS System',
        '06. Personal AI Agent'
      ].join('\n'),
    focus: () => 'Cloud Engineering | DevOps Engineering | Cybersecurity | DevSecOps | AI/ML',
    motto: () => '"Building technology. Securing systems. Creating intelligent solutions."'
  };

  const appendEntry = (cmd, response, accent = false) => {
    if (!termOutput) return;
    const entry = document.createElement('div');
    entry.className = 'term-entry';

    const line = document.createElement('p');
    line.className = 'term-line';
    const prompt = document.createElement('span');
    prompt.className = 'prompt';
    prompt.textContent = '$';
    line.appendChild(prompt);
    line.appendChild(document.createTextNode(` ${cmd}`));

    const out = document.createElement('p');
    out.className = accent ? 'term-out term-accent' : 'term-out';
    out.textContent = response;

    entry.appendChild(line);
    entry.appendChild(out);
    termOutput.appendChild(entry);
    termOutput.scrollTop = termOutput.scrollHeight;
  };

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      if (termOutput) termOutput.innerHTML = '';
      return;
    }
    if (Object.prototype.hasOwnProperty.call(COMMANDS, cmd)) {
      appendEntry(cmd, COMMANDS[cmd](), cmd === 'motto');
    } else {
      appendEntry(cmd, `command not found: ${cmd}. Try "help".`);
    }
  };

  termForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    runCommand(termInput?.value || '');
    if (termInput) termInput.value = '';
  });

  document.querySelectorAll('[data-cmd]').forEach((chip) => {
    chip.addEventListener('click', () => {
      runCommand(chip.getAttribute('data-cmd') || '');
      termInput?.focus();
    });
  });

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
