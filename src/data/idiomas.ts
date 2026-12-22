export interface Idioma {
  nome: string;
  /** Outro nome pelo qual o idioma é conhecido. */
  outroNome?: string;
  /** Língua usada na mesa para representá-lo. Ausente nos idiomas próprios da campanha. */
  mesa?: string;
  tradutor?: string;
}

/** Correspondências canonizadas da mesa. */
export const idiomas: Idioma[] = [
  { nome: "Abissal", outroNome: "Abyssal", mesa: "Russo" },
  { nome: "Celestial", mesa: "Latim" },
  { nome: "Comum", mesa: "Português" },
  { nome: "Dracônico", mesa: "Alto Valiriano", tradutor: "https://altovaliriano.campanharpg.com.br/" },
  { nome: "Élfico", mesa: "Francês" },
  { nome: "Feérico", outroNome: "Sylvan", mesa: "Gaélico" },
  { nome: "Halfling", mesa: "Espanhol" },
  { nome: "Incomum", mesa: "Inglês" },
  { nome: "Infernal", mesa: "Latim Espelhado" },
  { nome: "Purang", mesa: "Japonês" },
  { nome: "Grung", tradutor: "https://grung.campanharpg.com.br/" },
  { nome: "Thorass", outroNome: "Antigo Comum" },
  { nome: "Vedalken", tradutor: "https://vedalken.campanharpg.com.br/" },
];
