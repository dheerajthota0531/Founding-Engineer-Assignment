# AI Chat Application

A complete AI chat interface built with Next.js 14+ featuring server-side rendering, autocomplete search, and nested comment functionality.

## 🚀 Features

### Core Features
- **Next.js 14+ App Router** - Modern file-based routing with server and client components
- **TanStack Query** - Advanced caching and data synchronization
- **TypeScript** - Full type safety throughout the application
- **Tailwind CSS** - Modern, responsive styling with shadcn/ui components
- **Server-Side Rendering (SSR)** - Questions and responses pre-rendered on server
- **Client-Side Rendering (CSR)** - Interactive search and comments
- **Hybrid SSR/CSR** - Optimal performance with progressive enhancement

### Search & Autocomplete
- **Debounced Search** - Optimized performance with 300ms debounce
- **Character Highlighting** - Bold/highlight matching text in results
- **Keyboard Navigation** - Arrow keys, Enter, and Escape support
- **Server-Side Search** - Initial results from server with client-side caching
- **Real-time Filtering** - Instant search results as you type

### Nested Comment System
- **Multi-level Threading** - Support for 4+ levels of comment nesting
- **CRUD Operations** - Create, edit, and delete comments
- **Optimistic Updates** - Immediate UI updates with error rollback
- **Vote System** - Upvote/downvote with persistent storage
- **Real-time Sorting** - Sort by newest, oldest, or most voted
- **Recursive Rendering** - Efficient nested comment display

### Chat Interface
- **Question Submission** - Selected questions appear as chat messages
- **Sticky Headings** - Current question becomes floating header
- **Scroll Behavior** - Dynamic header updates on scroll
- **Professional UI** - Clean, modern chat interface like ChatGPT/Perplexity

## 🏗️ Architecture

### Folder Structure
```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── questions/     # Questions API
│   │   ├── comments/      # Comments API
│   │   └── search/       # Search API
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── chat/             # Chat interface components
│   ├── search/           # Search components
│   ├── comments/         # Comment system components
│   └── layout/           # Layout components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
├── constants/             # Application constants
└── providers/            # React context providers
```

### Server vs Client Components

#### Server Components (SSR)
- Initial questions list rendering
- Static response content display
- SEO-optimized content structure
- Initial data loading

#### Client Components (CSR)
- Search autocomplete functionality
- Comment interactions (add, edit, delete, vote)
- Real-time UI updates and animations
- User interaction handling

### Data Flow
1. **Questions** - Pre-rendered on server, cached on client
2. **Comments** - Loaded and cached on client with TanStack Query
3. **Search** - Server-side initial results, client-side caching
4. **Votes** - Optimistic updates with localStorage persistence

## 🛠️ Technology Stack

- **Next.js 16** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **TanStack Query** - Data fetching and caching
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern UI component library
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icons

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd ai-chat-app

# Install dependencies
npm install

# Copy environment variables
cp env.example .env.local

# Start development server
npm run dev
```

### Available Scripts
```bash
npm run dev           # Start development server
npm run build         # Build for production
npm run start         # Start production server
npm run lint          # Run ESLint
npm run lint:fix      # Fix ESLint errors
npm run type-check    # Run TypeScript checks
npm run preview       # Build and preview production
npm run deploy        # Deploy to Vercel (production)
npm run deploy:preview # Deploy preview to Vercel
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Quick Deploy:**
   ```bash
   npm i -g vercel
   vercel login
   npm run deploy
   ```

2. **GitHub Integration:**
   - Push to GitHub
   - Connect repository to Vercel
   - Automatic deployments on push

3. **Environment Variables:**
   - Add variables from `env.example` to Vercel dashboard
   - Set `NODE_ENV=production`

📖 **Detailed deployment guide**: See [DEPLOYMENT.md](./DEPLOYMENT.md)

## 📱 Usage

### Search Questions
1. Use the search bar to find questions
2. Navigate results with arrow keys
3. Press Enter to select a question
4. Press Escape to close search

### Chat Interface
1. Select a question from the sidebar or search
2. View the AI response
3. Ask follow-up questions
4. Scroll to see conversation history

### Comments System
1. Add comments to any question
2. Reply to existing comments (nested threading)
3. Vote on comments (upvote/downvote)
4. Edit or delete your comments
5. Sort comments by newest, oldest, or most voted

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Customization
- Modify `src/constants/index.ts` for app configuration
- Update `src/types/index.ts` for data models
- Customize styling in `src/app/globals.css`

## 🎯 Performance Optimizations

- **Code Splitting** - Automatic route-based splitting
- **Image Optimization** - Next.js Image component
- **Caching** - TanStack Query for API responses
- **Debouncing** - Search input optimization
- **Virtual Scrolling** - For large comment lists
- **Intersection Observer** - Lazy loading support
- **Memory Management** - Proper cleanup and error boundaries

## 🧪 Testing

The application includes:
- TypeScript type checking
- ESLint for code quality
- Error boundaries for graceful failures
- Optimistic updates with rollback

## 📝 API Endpoints

### Questions
- `GET /api/questions` - Fetch questions with pagination
- `GET /api/questions?category=React` - Filter by category

### Comments
- `GET /api/comments?questionId=1` - Fetch comments for question
- `POST /api/comments` - Create new comment
- `PUT /api/comments/:id` - Update comment
- `DELETE /api/comments/:id` - Delete comment

### Search
- `GET /api/search?q=react` - Search questions

## 🔮 Future Enhancements

- Real-time WebSocket connections
- User authentication and profiles
- Advanced search filters
- Comment moderation
- Mobile app support
- AI response generation
- File upload support
- Dark mode toggle

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

Built with ❤️ using Next.js, React, and TypeScript