import { renderMermaidSVG } from 'beautiful-mermaid';

// Diagrams are drawn while the site is built and shipped as plain SVG: the pages send no scripts, so nothing
// could draw them in the reader's browser. A diagram of a kind the renderer does not know, or one it cannot
// read at all, fails the build: better no post than a post showing its diagram as raw text. The renderer is
// lenient, so a diagram that is merely wrong may still be drawn, wrongly.
export function remarkMermaid() {
  return (tree, file) => {
    const walk = (node) => {
      if (!node.children) return;
      node.children.forEach((child, i) => {
        if (child.type === 'code' && child.lang === 'mermaid') {
          let svg;
          try {
            svg = renderMermaidSVG(child.value, { bg: '#ffffff', fg: '#1d1a16', transparent: true });
          } catch (e) {
            throw new Error(`${file.path ?? 'a post'}: a mermaid diagram could not be drawn (${e.message})`);
          }
          // The renderer asks a font service for its typeface; this site fetches nothing from third parties.
          svg = svg.replace(/(<style[^>]*>)\s*@import url\([^)]*\);?/g, '$1');
          node.children[i] = { type: 'html', value: `<figure class="diagram">${svg}</figure>` };
        } else walk(child);
      });
    };
    walk(tree);
  };
}
