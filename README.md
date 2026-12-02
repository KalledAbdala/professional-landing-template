# Ília · demonstração de clínica estética
Use npm ci e npm run dev para abrir no computador. npm run build gera dist.
Edite src/data/client.js para configurar tratamentos, equipe, horários e contato. contactUrl e mapUrl aceitam links HTTPS. Substitua o e-mail reservado .example, os dados fictícios, as imagens e o aviso demonstrativo ao personalizar para uma clínica real. Atualize também index.html e public/favicon.svg.
Os cards compartilham PhotoCard. A paleta fica em src/styles/global.css e as animações com GSAP e ScrollTrigger em src/hooks/useClinicMotion.js. A preferência de movimento reduzido desativa as animações.
Direção de arte: Aevi Wellness (Refero) e Duo Studio (Landing.love). Estrutura de atendimento inspirada na apresentação das Clínicas Nepuga. Fotografias ilustrativas do Unsplash armazenadas em src/assets.
