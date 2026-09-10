<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:06B6D4,100:0F172A&height=180&section=header&text=Trello%20Clone&fontSize=36&fontColor=ffffff&animation=fadeIn&fontAlignY=35&desc=Brayan%20R.%20Silveira&descAlignY=55&descSize=16" width="100%"/>

### Kanban Boards · Drag & Drop

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide-F56565?style=for-the-badge&logo=lucide&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

<br/>

[![Portfolio](https://img.shields.io/badge/Portfolio-10b981?style=for-the-badge&logo=googlechrome&logoColor=white)](https://brayansilver.github.io)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/BrayanSilver)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/brayan-r-silveira-b80636150/)
[![Email](https://img.shields.io/badge/Email-000000?style=for-the-badge&logo=gmail&logoColor=white)](mailto:brayansilver.teen@gmail.com)
![Last Commit](https://img.shields.io/github/last-commit/BrayanSilver/TRELLO_KANBAN?style=for-the-badge&color=06B6D4&labelColor=000000)
![Stars](https://img.shields.io/github/stars/BrayanSilver/TRELLO_KANBAN?style=for-the-badge&color=06B6D4&labelColor=000000)
![Top Language](https://img.shields.io/github/languages/top/BrayanSilver/TRELLO_KANBAN?style=for-the-badge&labelColor=000000)

</div>

---

## 📌 Sobre

Clone do Trello com quadros, listas, cards com drag-and-drop, labels, checklists e persistência mock em JSON.

## 📊 Status cards

<div align="center">
  <img src="https://github-readme-stats.vercel.app/api/pin/?username=BrayanSilver&repo=TRELLO_KANBAN&theme=tokyonight&hide_border=true" height="140" />
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=BrayanSilver&layout=compact&theme=tokyonight&hide_border=true&repos=TRELLO_KANBAN" height="140" />
</div>

## 🎬 Demo animada

<div align="center">

![Demo Trello Clone](fotosProjeto/demo.gif)

</div>

> Slideshow gerado a partir das capturas em `fotosProjeto/`. Para um GIF de tela real (5–8s), grave com ScreenToGif / Gifski e substitua este arquivo.


## 🔄 Arquitetura / fluxo

```mermaid
flowchart LR
  User([Usuário]) --> FE[Next.js :3000]
  FE --> API[NestJS :3003]
  API --> B[Boards]
  API --> L[Lists]
  API --> C[Cards + Move]
  B --> JSON[(boards.json)]
```

## ✨ Funcionalidades

Quadros · Listas Kanban · Cards · Drag-and-drop · Modal de detalhes · Labels e membros


## ▶️ Como rodar

```bash
cd backend && npm install && npm run start:dev   # :3003
cd frontend && npm install && npm run dev        # :3000
```


## 🖼️ Galeria

### Quadro Kanban
![Quadro Kanban](fotosProjeto/1.png)

### Detalhes
![Detalhes](fotosProjeto/2.png)

### Listas
![Listas](fotosProjeto/3.png)

### Cards
![Cards](fotosProjeto/4.png)

### Overview
![Overview](fotosProjeto/5.png)


---

<div align="center">

**Brayan R. Silveira** · Full Stack Developer

[Portfolio](https://brayansilver.github.io) · [GitHub](https://github.com/BrayanSilver) · [LinkedIn](https://www.linkedin.com/in/brayan-r-silveira-b80636150/)

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F172A,100:06B6D4&height=100&section=footer" width="100%"/>

</div>
