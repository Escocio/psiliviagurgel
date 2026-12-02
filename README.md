# Site — Lívia Gurgel · Psicóloga Clínica

Site institucional estático (HTML + CSS + JavaScript puro). Não precisa de build, Node ou instalação.

## Estrutura

```
index.html              página única
css/styles.css          estilos e design tokens (cores, tipografia, espaçamentos)
js/main.js              menu mobile, FAQ, animações, vídeo do hero, link de agendamento
js/music.js             botão de música ambiente
assets/img/             logo, fotos e marcas
assets/video/           vídeo do hero (hero-brain.mp4)
assets/audio/           música ambiente (musica-ambiente.mp3)
vercel.json             cache e URLs limpas na Vercel
```

## Ver no computador

Abra `index.html` no navegador. Para testar como no servidor (recomendado):

```
python3 -m http.server 8000
```

e acesse http://localhost:8000

## Publicar no GitHub + Vercel

1. Crie um repositório no GitHub e envie esta pasta:
   ```
   git init
   git add .
   git commit -m "Site Lívia Gurgel"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
   git push -u origin main
   ```
2. Em vercel.com → **Add New → Project** → importe o repositório.
3. Framework Preset: **Other**. Deixe Build Command e Output Directory vazios (a raiz já é o site). Clique em **Deploy**.

## O que você precisa preencher

- **WhatsApp:** em `js/main.js`, na linha `const SITE={whatsapp:"..."}`, troque pelo link direto, por exemplo `https://wa.me/55DDDNUMERO`. Hoje os botões "Agendar atendimento" abrem o Linktree.
- **Música ambiente:** `assets/audio/musica-ambiente.mp3` é uma faixa original gerada por código, usada como ponto de partida. Para usar outra, substitua o arquivo mantendo o mesmo nome. Use somente faixas com licença que permita uso comercial (royalty-free ou CC0).
- **Fotos:** `assets/img/` contém fotos retiradas do Instagram dela. Confirme que ela tem os direitos e a autorização de uso.
- **Texto do aviso ético** (antes do rodapé) e **resumo do "Sobre mim"**: devem ser revisados pela psicóloga.
- **Online/presencial:** o site informa só atendimento online; o Instagram dela cita também presencial. Confirme.
- **SEO/compartilhamento (opcional):** adicione tags Open Graph e uma imagem de pré-visualização no `<head>` do `index.html` quando tiver o domínio final.

## Observações técnicas

- Fontes (Lora e DM Sans) carregam do Google Fonts.
- O vídeo do hero e a música respeitam as regras de navegadores móveis (mudo, sem tela cheia; a música só toca por clique).
- Animações respeitam `prefers-reduced-motion`, exceto o vídeo do hero, que continua tocando por escolha de design.
