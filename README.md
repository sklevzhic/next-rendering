# Next.js App - FSD Architecture

Демонстрация различных стратегий рендеринга в Next.js с использованием Feature-Sliced Design.

## 🚀 Быстрый старт

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000)

## 📱 Страницы

- **Главная** (`/`) - Навигация и модальное окно
- **CSR** (`/posts-csr`) - Client Side Rendering
- **SSR** (`/posts-ssr`) - Server Side Rendering  
- **SSG** (`/posts-ssg`) - Static Site Generation
- **ISR** (`/posts-isr`) - Incremental Static Regeneration

## 🛠️ Технологии

- Next.js 15 + TypeScript
- Tailwind CSS + Radix UI
- React Hook Form + Zod
- Lucide React иконки

## 🏗️ Архитектура

```
src/
├── app/           # Next.js App Router
├── features/      # Бизнес-фичи
├── entities/      # Бизнес-сущности  
└── shared/        # Переиспользуемые модули
```