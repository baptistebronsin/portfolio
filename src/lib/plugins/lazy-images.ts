import type { Root } from 'hast';
import { imageMetadata } from 'astro/assets/utils';
import { readFile } from 'node:fs/promises';
import { visit } from 'unist-util-visit';

// Images of public/images, written as ![]() or <img>: lazy loading except for the first one of the
// page, and their real size so the text does not move when they load. A missing file stops the build.
const rehypeLazyImages = () => async (tree: Root) => {
  const images: { src: string; set: (name: string, value: string) => void }[] = [];

  visit(tree, (node: any) => {
    if (node.type === 'element' && node.tagName === 'img') {
      images.push({ src: node.properties.src, set: (name, value) => { node.properties[name] ??= value; } });
    } else if (/^mdxJsx(Flow|Text)Element$/.test(node.type) && node.name === 'img') {
      const get = (name: string) => node.attributes.find((a: any) => a.name === name);
      images.push({
        src: get('src')?.value,
        set: (name, value) => { if (!get(name)) node.attributes.push({ type: 'mdxJsxAttribute', name, value }); },
      });
    }
  });

  await Promise.all(images.map(async ({ src, set }, i) => {
    if (i > 0) set('loading', 'lazy');
    if (typeof src !== 'string' || !src.startsWith('/images/')) return;
    const { width, height } = await imageMetadata(await readFile(`public${src}`), src);
    set('width', String(width));
    set('height', String(height));
  }));
};

export default rehypeLazyImages;
