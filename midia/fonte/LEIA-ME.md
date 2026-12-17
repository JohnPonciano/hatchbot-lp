# Fonte do kit de mídia

- `marca.js`: cores e a turma de agentes. Os desenhos vêm de `../../bichos.js`, o mesmo arquivo que o site usa.
- `gerar.js`: gera todas as imagens do kit em `midia/`.

Para gerar de novo, na raiz do repositório:

    node midia/fonte/gerar.js            # tudo
    node midia/fonte/gerar.js stories    # só o que tiver "stories" no nome

Depois, refaça o zip:

    cd midia && rm -f zaizai-kit-de-midia.zip && python3 -c "import zipfile,glob; z=zipfile.ZipFile('zaizai-kit-de-midia.zip','w',zipfile.ZIP_DEFLATED); [z.write(f) for p in ['marca','perfil','destaques','posts','stories'] for f in glob.glob(p+'/**/*.*', recursive=True)]; z.write('legendas.md')"

Precisa do Playwright e das fontes Inter e Inter Display instaladas.
