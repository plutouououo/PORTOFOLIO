/**
 * ============================================================
 * SKILLS / TECH STACK
 * Add, remove or reorder freely. Each skill is { name, icon, color }.
 * `icon`  — any component from react-icons (https://react-icons.github.io/react-icons/)
 * `color` — the brand colour used for the icon inside the pill.
 * ============================================================
 */

import {
  SiJavascript,
  SiPython,
  SiSolidity,
  SiDart,
  SiHtml5,
  SiCss,
  SiReact,
  SiTailwindcss,
  SiVite,
  SiFlutter,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiFirebase,
  SiEthereum,
  SiGit,
  SiGithub,
  SiFigma,
  SiPostman,
  SiNetlify,
} from 'react-icons/si'
import { FaCube, FaLink, FaCode } from 'react-icons/fa'

export const skillGroups = [
  {
    category: 'Languages',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { name: 'Python', icon: SiPython, color: '#3776ab' },
      { name: 'HTML5', icon: SiHtml5, color: '#e34f26' },
      { name: 'CSS3', icon: SiCss, color: '#1572b6' },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React', icon: SiReact, color: '#61dafb' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'Flutter', icon: SiFlutter, color: '#02569b' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5fa04e' },
      // { name: 'Express', icon: SiExpress, color: '#404040' },
      { name: 'MySQL', icon: SiMysql, color: '#00618a' },
    ],
  },
  // {
  //   category: 'Blockchain / Web3',
  //   skills: [
  //     { name: 'Solidity', icon: SiSolidity, color: '#363636' },
  //     { name: 'Ethereum', icon: SiEthereum, color: '#627eea' },
  //     { name: 'Hardhat', icon: FaCube, color: '#f9c22e' },
  //     { name: 'Ethers.js', icon: FaLink, color: '#2535a0' },
  //     { name: 'Smart Contracts', icon: FaCode, color: '#4f46e5' },
  //   ],
  // },
  {
    category: 'Tools',
    skills: [
      { name: 'Git', icon: SiGit, color: '#f05032' },
      { name: 'GitHub', icon: SiGithub, color: '#181717' },
      { name: 'VS Code', icon: FaCode, color: '#007acc' },
      { name: 'Figma', icon: SiFigma, color: '#f24e1e' },
    ],
  },
]
