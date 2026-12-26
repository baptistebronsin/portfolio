import type { Element, Root } from 'hast';
import { visit } from 'unist-util-visit';

// Markdown links to other sites open in a new tab; links to this site stay in the same tab.
const rehypeExternalLinks = () => (tree: Root) => {
  visit(tree, 'element', (node: Element) => {
    const href = node.tagName === 'a' ? node.properties?.href : undefined;
    if (typeof href === 'string' && /^https?:\/\//.test(href) && new URL(href).hostname !== 'baptistebronsin.be') {
      node.properties.target = '_blank';
      node.properties.rel = ['noopener', 'noreferrer'];
    }
  });
};

export default rehypeExternalLinks;
