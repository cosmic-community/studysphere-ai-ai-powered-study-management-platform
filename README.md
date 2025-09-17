# StudySphere AI - AI-Powered Study Management Platform

![StudySphere AI Preview](https://imgix.cosmicjs.com/f2006940-93f1-11f0-bba7-d56988718db7-photo-1635070041078-e363dbe005cb-1758132776254.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A comprehensive educational platform that combines AI-powered learning assistance with parental oversight and progress tracking. Built with Next.js 15 and powered by Cosmic for seamless content management.

## Features

- 🧠 **AI-Powered Learning** - Interactive quizzes with detailed explanations
- 📚 **Study Session Management** - Track focus scores and learning progress
- 🎯 **Curated Resources** - YouTube videos, articles, and interactive tools
- 👨‍👩‍👧‍👦 **Parent Dashboard** - Comprehensive reports and AI recommendations
- 💡 **Personalized Tips** - AI-generated motivational messages and study techniques
- ⚙️ **App Settings** - Configurable parental controls and study preferences
- 📊 **Progress Tracking** - Detailed analytics and performance insights

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68caf984fe0840663f64fdf4&clone_repository=68cafbbcfe0840663f64fe1c)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Study sphere AI is an AI-powered parental control study app that helps students stay focused and learn effectively. Parents set a master password to control app deletion and settings. Students select their study schedule, and during this time, distracting apps are blocked. After each session, an AI quiz tests learning, with explanations if skipped. If a student doesn't understand a topic, the AI provides step-by-step explanations when asked. The app also offers topic-related resources like YouTube videos, articles, and tutorials to enhance understanding. Parents receive daily updates on study time, quiz performance, and app activity, while AI gives personalized tips, motivational messages, and progress tracking. FocusGuard AI ensures effective learning with full parental oversight"

### Code Generation Prompt

> Based on the content model I created for "Study sphere AI is an AI-powered parental control study app that helps students stay focused and learn effectively. Parents set a master password to control app deletion and settings. Students select their study schedule, and during this time, distracting apps are blocked. After each session, an AI quiz tests learning, with explanations if skipped. If a student doesn't understand a topic, the AI provides step-by-step explanations when asked. The app also offers topic-related resources like YouTube videos, articles, and tutorials to enhance understanding. Parents receive daily updates on study time, quiz performance, and app activity, while AI gives personalized tips, motivational messages, and progress tracking. FocusGuard AI ensures effective learning with full parental oversight", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Cosmic** - Headless CMS for content management
- **React** - Component-based UI library

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account and bucket

### Installation

1. Clone this repository
2. Install dependencies:
```bash
bun install
```

3. Set up your environment variables:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetching Learning Topics

```typescript
import { cosmic } from '@/lib/cosmic'

const topics = await cosmic.objects
  .find({ type: 'learning-topics' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Creating Study Sessions

```typescript
const session = await cosmic.objects.insertOne({
  type: 'study-sessions',
  title: `${studentName}'s ${subject} Session - ${date}`,
  metadata: {
    student_name: studentName,
    subject: { key: 'math', value: 'Mathematics' },
    duration_minutes: 45,
    study_date: '2024-01-15',
    focus_score: 8
  }
})
```

## Cosmic CMS Integration

This application integrates with the following Cosmic object types:

- **Study Sessions** - Track student learning sessions and progress
- **AI Quizzes** - Interactive quizzes with multiple choice questions
- **Learning Topics** - Subject-specific educational content
- **Study Resources** - Curated external learning materials
- **Parent Reports** - Comprehensive progress summaries
- **AI Tips** - Personalized motivational messages
- **App Settings** - Configurable parental controls

## Deployment Options

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Add your environment variables in the Vercel dashboard
3. Deploy automatically on every push

### Netlify

1. Connect your repository to Netlify
2. Set build command: `bun run build`
3. Set publish directory: `out`
4. Add environment variables in Netlify dashboard

For production deployment, make sure to set your environment variables in your hosting platform's dashboard.

<!-- README_END -->