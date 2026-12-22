import type { VinculoMusica } from "../data/vinculos";

/**
 * Preenche a seção de músicas da ficha de um vínculo, agrupando os links pela
 * relação da pessoa com cada canção ("Autora de", "Retratada em"...).
 */
export function preencherMusicas(secao: HTMLElement, dados: string | undefined, classeLinks = ""): void {
  const musicas = JSON.parse(dados ?? "[]") as VinculoMusica[];
  secao.replaceChildren();
  secao.hidden = musicas.length === 0;

  new Set(musicas.map((musica) => musica.relacao)).forEach((relacao) => {
    const titulo = document.createElement("h3");
    titulo.textContent = `${relacao}:`;
    const links = document.createElement("div");
    if (classeLinks) links.className = classeLinks;
    musicas.filter((musica) => musica.relacao === relacao).forEach((musica) => {
      const link = document.createElement("a");
      link.href = `/universo/documentos/${musica.slug}/`;
      link.textContent = musica.titulo;
      links.append(link);
    });
    secao.append(titulo, links);
  });
}
