// Everything the pages say lives here.

export type Status = 'open' | 'live' | 'private' | 'soon';

export interface Project {
  name: string;
  blurb: string;
  status: Status;
  tags: string[];
  /** Where a visitor can go. A private project has a link only if it has a door meant for the public. */
  href?: string;
  linkText?: string;
  /** A recording to watch elsewhere, shown as a still kept on this site. */
  video?: { href: string; still: string; label: string };
  /** A picture shown beside the words, such as a book's cover. */
  image?: { src: string; alt: string; width: number; height: number };
}

export interface Group { title: string; note?: string; projects: Project[] }

export const groups: Group[] = [
  {
    title: 'Open source, at work',
    note: 'What I am paid to build, in the open.',
    projects: [
      {
        name: 'Hyperlight',
        blurb: 'A lightweight virtual machine manager, made to be embedded in an application. It runs untrusted code in micro virtual machines with very low latency and overhead.',
        status: 'open', tags: ['Rust', 'hypervisors'],
        href: 'https://github.com/hyperlight-dev/hyperlight', linkText: 'hyperlight-dev/hyperlight',
      },
      {
        name: 'hyperlight-unikraft',
        blurb: 'Ordinary Linux programs (Python, Node.js, .NET, Go, Bash) inside Hyperlight micro-VMs, on a Unikraft unikernel.',
        status: 'open', tags: ['Rust', 'C', 'unikernels'],
        href: 'https://github.com/hyperlight-dev/hyperlight-unikraft', linkText: 'hyperlight-dev/hyperlight-unikraft',
      },
      {
        name: 'WASI proposals',
        blurb: 'SpiderLightning, the project I worked on before Hyperlight, became several WASI proposals, e.g. wasi:messaging.',
        status: 'open', tags: ['WebAssembly', 'standards'],
        href: 'https://github.com/WebAssembly/WASI/blob/main/docs/Proposals.md', linkText: 'all WASI proposals',
      },
    ],
  },
  {
    title: 'Teaching',
    note: 'I like helping people learn.',
    projects: [
      {
        name: 'Server-side WebAssembly',
        blurb: 'A book with Manning on building and deploying lightweight apps with WebAssembly outside the browser. The code is open.',
        status: 'live', tags: ['book', 'WebAssembly'],
        href: 'https://www.manning.com/books/server-side-webassembly', linkText: 'manning.com',
        image: { src: '/img/server-side-webassembly.jpg', alt: 'The cover of Server-side WebAssembly', width: 360, height: 451 },
      },
      {
        name: 'Intro to Rust',
        blurb: 'A course made with Udacity for people meeting Rust for the first time.',
        status: 'live', tags: ['course', 'Rust'],
        href: 'https://www.udacity.com/course/intro-to-rust--cd13678', linkText: 'udacity.com',
      },
      {
        name: 'danlogs',
        blurb: 'A YouTube channel on Rust and WebAssembly.',
        status: 'live', tags: ['video'],
        href: 'https://www.youtube.com/c/danlogs', linkText: 'youtube.com/c/danlogs',
      },
    ],
  },
  {
    title: 'Tournaments',
    note: 'I help run Microspacing Vancouver, a free weekly Smash Bros. tournament: every Monday since January 2023, more than 160 events so far.',
    projects: [
      {
        name: 'MSV Hub',
        blurb: 'What runs the night: seeding, Swiss rounds, brackets, station assignments, rankings, and the chores after everyone goes home.',
        status: 'open', tags: ['SvelteKit', 'TypeScript'],
        href: 'https://microspacing.com', linkText: 'microspacing.com',
      },
      {
        name: 'Smithereens',
        blurb: 'An open-source visualizer for a player’s tournament results.',
        status: 'open', tags: ['Rust', 'Svelte'],
        href: 'https://smithe.net', linkText: 'smithe.net',
      },
    ],
  },
  {
    title: 'In the works',
    note: 'Other things I am working on.',
    projects: [
      {
        name: 'runningoat',
        blurb: 'A running plan that decides how hard each 5K or 10K session is and calls out the exact treadmill speed.',
        status: 'soon', tags: ['invite only for now'],
        href: 'https://runningoat.app', linkText: 'runningoat.app',
        image: { src: '/img/runningoat.png', alt: 'The app during a run: the word Fast and the speed 7.2 mph in large type on an orange screen', width: 330, height: 717 },
      },
      {
        name: 'Abaporu',
        blurb: 'A kid wakes up beside a cotton candy lake, in Foodland, in a body that is not his. Everyone here is food, and kind, and delicious. He is very hungry.',
        status: 'soon', tags: ['story RPG'],
        video: { href: 'https://www.youtube.com/watch?v=lCcLPr8Al_E', still: '/img/abaporu-teaser.jpg', label: 'An early teaser, from 2018' },
      },
    ],
  },
  {
    title: 'Made for myself',
    projects: [
      {
        name: 'keiko',
        blurb: 'A few minutes of study a day, on a plan: Japanese, trivia, the countries of the world, physics.',
        status: 'private', tags: ['TypeScript', 'Cloudflare Workers'],
      },
      {
        name: 'bottega',
        blurb: 'Where I work with AI coding agents: one board to see what each is doing, talk to it and review what it made, next to my calendar and notes.',
        status: 'private', tags: ['TypeScript', 'Cloudflare Workers'],
      },
      {
        name: 'cofre',
        blurb: 'One read-only view of my finances.',
        status: 'private', tags: ['TypeScript', 'Cloudflare Workers'],
      },
    ],
  },
];

export const featured = ['Hyperlight', 'hyperlight-unikraft', 'Server-side WebAssembly', 'runningoat'];

export const talks: { title: string; href: string; where?: string }[] = [
  { title: 'Running Wasmtime in Hardware-Isolated Microenvironments', href: 'https://youtu.be/jwta07eFEJE', where: 'WasmCon EU 2026' },
  { title: 'VM-Class Secure, Millisecond-Fast Cloud-Native Apps With Hyperlight + Nanvix', href: 'https://youtu.be/uA8WitzWeN4' },
  { title: 'Re-Engineering Microsoft’s Hyperlight in Rust', href: 'https://youtu.be/UMofWL3GjWw' },
  { title: 'Wasm, Envoy, and Hyperlight Walk Into a Pod: No Vulnerabilities Allowed', href: 'https://youtu.be/83Dv8vymBZs' },
  { title: 'Virtual Machines, Containers, and WebAssembly Face-off', href: 'https://youtu.be/IwjGnxS-GaQ' },
  { title: 'Sandboxing Your Sandbox: Leveraging Hypervisors for WebAssembly Security', href: 'https://youtu.be/v1bI1eHVwAw' },
  { title: 'wasi-cloud: The Future of Cloud Computing with WebAssembly', href: 'https://youtu.be/Z7cSjIp7vRg' },
  { title: 'A New Kind of Cloud Native Interface with WebAssembly', href: 'https://youtu.be/ssdmluOMfPM' },
  { title: 'An Introduction to WebAssembly: From the Browser to the SpiderLightning Cloud', href: 'https://youtu.be/LPevmMY8KcE' },
];

/** Writing published somewhere other than this site. */
export const elsewhere: { title: string; href: string; where: string; date: string }[] = [
  {
    title: 'Run Linux applications in hypervisor-isolated micro-VMs with Hyperlight',
    href: 'https://www.cncf.io/blog/2026/11/09/run-linux-applications-in-hypervisor-isolated-micro-vms-with-hyperlight/',
    where: 'CNCF blog', date: '2026-11-09',
  },
  {
    title: 'Hyperlight Nanvix: POSIX support for Hyperlight Micro-VMs',
    href: 'https://opensource.microsoft.com/blog/2026/01/28/hyperlight-nanvix-posix-support-for-hyperlight-micro-vms/',
    where: 'Microsoft Open Source blog', date: '2026-01-28',
  },
  {
    title: 'Hyperlight: Achieving 0.0009-second micro-VM execution time',
    href: 'https://opensource.microsoft.com/blog/2025/02/11/hyperlight-creating-a-0-0009-second-micro-vm-execution-time/',
    where: 'Microsoft Open Source blog', date: '2025-02-11',
  },
];

export const links = [
  { text: 'GitHub', href: 'https://github.com/danbugs' },
  { text: 'YouTube', href: 'https://www.youtube.com/c/danlogs' },
  { text: 'RSS', href: '/rss.xml' },
];
