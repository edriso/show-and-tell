import { createBrowserRouter } from 'react-router'
import { HomePage } from './home/HomePage'
import { Layout } from './shared/Layout'
import { NotFound } from './shared/NotFound'
import { TalkPage } from './shared/TalkPage'

export const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <HomePage /> },
        { path: 'talks/:slug', element: <TalkPage page="deck" /> },
        { path: 'talks/:slug/notes', element: <TalkPage page="notes" /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
)
