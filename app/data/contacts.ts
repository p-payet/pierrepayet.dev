export const maltUrl = 'https://www.malt.fr/profile/pierrepayet';

const contacts: Array<{
  method: string;
  link: string;
  label: string;
}> = [
  {
    method: 'Email',
    link: 'mailto:pierre.payet@outlook.com',
    label: 'pierre.payet@outlook.com',
  },
  {
    method: 'Malt',
    link: maltUrl,
    label: 'pierrepayet',
  },
  {
    method: 'GitHub',
    link: 'https://github.com/p-payet',
    label: 'git/p-payet',
  },
  {
    method: 'LinkedIn',
    link: 'https://www.linkedin.com/in/pierre-payet-457476136',
    label: 'in/pierre-payet-457476136',
  },
];

export default contacts;
