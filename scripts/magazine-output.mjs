import { readdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const magazineRoute = path => /^\/(?:$|(?:about|privacy|terms)\/$|facility-management\/)/.test(path);

// Only narrow the generated Pages artifact. Keep the learning sources in Git.
export const magazineOutput = {
  name: 'magazine-output',
  hooks: {
    'astro:build:done': ({dir}) => {
      const root = fileURLToPath(dir);
      const keep = (folder, allowed) => {
        for (const name of readdirSync(join(root, folder))) {
          if (!allowed(name)) rmSync(join(root, folder, name), {recursive:true, force:true});
        }
      };
      const shared = new Set(['index.html','404.html','_astro','images','fonts','licenses','ads.txt','robots.txt','og-facility.png','favicon.svg','favicon-approved-v1.png','favicon-96x96.png','favicon-current.svg']);
      keep('.', name => shared.has(name) || magazineRoute('/'+name+'/') || /^sitemap-(index|\d+)\.xml$/.test(name));
      keep('images', name => name.startsWith('facility-'));
      const pages = readdirSync(root, {recursive:true}).filter(file => file.endsWith('.html'));
      const linked = new Set(pages.flatMap(file =>
        [...readFileSync(join(root,file),'utf8').matchAll(/(?:src|href)="\/_astro\/([^"]+)"/g)].map(match => match[1])));
      keep('_astro', name => linked.has(name));
    }
  }
};

// Preserve link labels and nested emphasis in the rendered Markdown.
export function textCitations() {
  return (tree, file) => {
    if (!file.path?.replaceAll('\\','/').includes('/content/facility/')) return;
    function visit(node) {
      if (!node.children) return;
      node.children = node.children.flatMap(child => {
        visit(child);
        if (child.tagName !== 'a' || !child.properties?.href) return [child];
        const url = new URL(child.properties.href, 'https://getpasslab.co.kr');
        return url.origin === 'https://getpasslab.co.kr' ? [child] : child.children;
      });
    }
    visit(tree);
  };
}
