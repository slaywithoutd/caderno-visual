/* Estrutura do caderno: módulos, matérias e (opcional) eixos de cada matéria. As aulas NÃO entram aqui: cada aula é uma pasta
   src/aulas/<modulo>/<materia>/<slug>/ com um meta.json, e o site encontra todas sozinho. */
export const site = {
  titulo: 'Caderno visual',
  subtitulo: 'Autoestudos reescritos como texto curto, desenhos e diagramas que se montam.',
};

export const modulos = [
  {
    slug: 'm8',
    titulo: 'Módulo 8',
    materias: [
      {
        slug: 'comp', titulo: 'Computação', descricao: 'Três eixos: linguagens formais e autômatos; arquitetura de computadores e sistemas operacionais; interface com dispositivos embarcados.',
        /* eixos da matéria, na ordem das aulas. Cada aula entra no eixo cujo título é igual ao "tema" do meta.json. */
        eixos: [
          { slug: 'lfa', titulo: 'Linguagens formais e autômatos', descricao: 'Linguagens, gramáticas e as máquinas que as reconhecem.' },
          { slug: 'sistemas', titulo: 'Do silício ao sistema operacional', descricao: 'Arquitetura de computadores e sistemas operacionais: do processador e da memória até processos, sincronização e gerência de recursos.' },
          { slug: 'interface', titulo: 'Interface com dispositivos embarcados', descricao: 'Como um programa conversa com um microcontrolador e como microcontroladores conversam entre si para sentir e agir no mundo: porta serial, USB, Web Serial API, sistemas ciberfísicos, SPI e rádio.' },
        ],
      },
      {
        slug: 'mat', titulo: 'Matemática', descricao: 'A matemática por trás da criptografia: resto, funções bijetoras, inverso modular, hash e chave pública.',
        eixos: [
          { slug: 'cripto', titulo: 'Criptografia e sua matemática', descricao: 'Quatro aulas (prof. Leandro Mundim, Stallings 2015): fundamentos e cifras clássicas, hash e integridade, criptografia simétrica, chave pública e RSA.' },
        ],
      },
      {
        slug: 'negocios', titulo: 'Negócios', descricao: '',
        eixos: [
          { slug: 'impacto', titulo: 'Terceiro setor e impacto', descricao: 'Quem mantém uma tecnologia social: Estado, mercado, terceiro setor e negócios sociais.' },
          { slug: 'inovacao', titulo: 'Economia da inovação', descricao: 'Ciclos econômicos, destruição criativa e a curva de adoção, aplicados a dispositivos assistivos.' },
        ],
      },
      { slug: 'ux', titulo: 'Design / UX', descricao: 'Conceitos conectados, decisões de projeto e exercícios para discutir e aplicar.' },
      { slug: 'lideranca', titulo: 'Liderança', descricao: '' },
    ],
  },
];
