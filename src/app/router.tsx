import { createBrowserRouter, Navigate } from 'react-router'
import { AppLayout } from '@/app/AppLayout'
import { BoardPage } from '@/features/board/BoardPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/board" replace /> },
      { path: 'board', element: <BoardPage /> },
    ],
  },
])
