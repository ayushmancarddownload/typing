import all from '../data/languages.json';
// enabled:false wale languages build, menu aur sitemap se hat jate hain.
export const langs = Object.fromEntries(Object.entries(all).filter(([, v]) => v.enabled !== false));
export const groups = ['India', 'Middle East & Central Asia', 'Europe', 'Africa', 'East & Southeast Asia'];
